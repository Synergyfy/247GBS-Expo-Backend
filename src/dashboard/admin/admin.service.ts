import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminService {
    private readonly logger = new Logger(AdminService.name);

    constructor(private readonly prisma: PrismaService) { }

    async getPendingApprovals() {
        return { success: true, data: [] };
    }

    async getProfile(userId: string) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, role: true },
        });
        return { success: true, data: user };
    }

    async approveItem(id: string) {
        return { success: true, message: `Approved item ${id}` };
    }

    async rejectItem(id: string) {
        return { success: true, message: `Rejected item ${id}` };
    }

    async getAllBusinesses() {
        const [businesses, totalOrders] = await Promise.all([
            this.prisma.user.findMany({
                where: { role: 'BUSINESS' },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    createdAt: true,
                    booth: {
                        select: {
                            id: true,
                            name: true,
                            category: true,
                            location: true,
                            phoneNumber: true,
                            website: true,
                            orders: { select: { totalAmount: true } },
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.order.aggregate({ _sum: { totalAmount: true } }),
        ]);

        const totalRevenue = Number(totalOrders._sum.totalAmount || 0);

        return {
            success: true,
            data: businesses.map(b => ({
                id: b.id,
                name: b.booth?.name || b.name || 'Unnamed Business',
                ownerName: b.name,
                email: b.email,
                category: b.booth?.category || 'General',
                location: b.booth?.location || '—',
                website: b.booth?.website || null,
                phoneNumber: b.booth?.phoneNumber || null,
                joinedAt: b.createdAt,
                revenue: b.booth?.orders.reduce((sum, o) => sum + Number(o.totalAmount), 0) || 0,
                boothId: b.booth?.id || null,
            })),
            stats: {
                total: businesses.length,
                totalRevenue,
            },
        };
    }

    async getAllUsers() {
        const users = await this.prisma.user.findMany({
            select: { id: true, name: true, email: true, role: true, createdAt: true },
            orderBy: { createdAt: 'desc' },
        });
        return { success: true, data: users };
    }



    async getSystemHealth() {
        return {
            success: true,
            data: {
                status: 'healthy',
                uptime: process.uptime(),
                timestamp: new Date().toISOString()
            }
        };
    }


    async getTickerItems() {
        return { success: true, data: [] };
    }

    async getConfiguration() {
        return { success: true, data: {} };
    }

    async getAuditLogs() {
        return { success: true, data: [] };
    }

    async getReports() {
        return { success: true, data: [] };
    }

    async getDisputes() {
        return { success: true, data: [] };
    }

    async getGovernance() {
        // Upsert ensures the singleton row always exists with defaults
        const [config, templates] = await Promise.all([
            this.prisma.governanceConfig.upsert({
                where: { id: 'singleton' },
                update: {},
                create: { id: 'singleton' },
            }),
            this.prisma.governanceTicketTemplate.findMany({
                orderBy: { createdAt: 'asc' },
            }),
        ]);

        return {
            success: true,
            data: {
                parameters: {
                    refundWindow: config.refundWindow,
                    ticketValidity: config.ticketValidity,
                    pointsRatio: config.pointsRatio,
                    redemptionValue: config.redemptionValue,
                    enforceMFA: config.enforceMFA,
                    geoFencing: config.geoFencing,
                },
                financial: {
                    platformCommission: config.platformCommission,
                    affiliateShare: config.affiliateShare,
                    globalVAT: config.globalVAT,
                },
                ecosystem: {
                    api: {
                        rateLimit: config.apiRateLimit,
                        allowWebhooks: config.allowWebhooks,
                        sandboxMode: config.sandboxMode,
                    }
                },
                templates: templates.map(t => ({
                    id: t.id,
                    name: t.name,
                    access: t.access,
                    minPrice: t.minPrice,
                    maxPrice: t.maxPrice,
                    priceRange: t.minPrice === 0 && t.maxPrice === 0 ? 'Gift Only' : `£${t.minPrice} - £${t.maxPrice}`,
                    status: t.status,
                    description: t.description,
                })),
            }
        };
    }

    async updateGovernance(data: any) {
        const { parameters, financial, ecosystem } = data;

        const updated = await this.prisma.governanceConfig.upsert({
            where: { id: 'singleton' },
            update: {
                ...(parameters && {
                    refundWindow: parameters.refundWindow,
                    ticketValidity: parameters.ticketValidity,
                    pointsRatio: parameters.pointsRatio,
                    redemptionValue: parameters.redemptionValue,
                    enforceMFA: parameters.enforceMFA,
                    geoFencing: parameters.geoFencing,
                }),
                ...(financial && {
                    platformCommission: financial.platformCommission,
                    affiliateShare: financial.affiliateShare,
                    globalVAT: financial.globalVAT,
                }),
                ...(ecosystem?.api && {
                    apiRateLimit: ecosystem.api.rateLimit,
                    allowWebhooks: ecosystem.api.allowWebhooks,
                    sandboxMode: ecosystem.api.sandboxMode,
                }),
            },
            create: { id: 'singleton' },
        });

        this.logger.log('Governance config updated');
        return { success: true, message: 'Governance saved', data: updated };
    }

    async createGovernanceTemplate(data: { name: string; access: string; minPrice: number; maxPrice: number; description?: string }) {
        const template = await this.prisma.governanceTicketTemplate.create({ data });
        return { success: true, data: template };
    }

    async deleteGovernanceTemplate(id: string) {
        await this.prisma.governanceTicketTemplate.delete({ where: { id } });
        return { success: true, message: 'Template deleted' };
    }
}

