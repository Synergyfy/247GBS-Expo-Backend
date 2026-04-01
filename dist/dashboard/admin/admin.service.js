"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AdminService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let AdminService = AdminService_1 = class AdminService {
    prisma;
    logger = new common_1.Logger(AdminService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getPendingApprovals() {
        return { success: true, data: [] };
    }
    async getProfile(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: { id: true, name: true, email: true, role: true },
        });
        return { success: true, data: user };
    }
    async approveItem(id) {
        return { success: true, message: `Approved item ${id}` };
    }
    async rejectItem(id) {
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
    async updateGovernance(data) {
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
    async createGovernanceTemplate(data) {
        const template = await this.prisma.governanceTicketTemplate.create({ data });
        return { success: true, data: template };
    }
    async deleteGovernanceTemplate(id) {
        await this.prisma.governanceTicketTemplate.delete({ where: { id } });
        return { success: true, message: 'Template deleted' };
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = AdminService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AdminService);
//# sourceMappingURL=admin.service.js.map