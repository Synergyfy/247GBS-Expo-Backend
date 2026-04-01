import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class GovernanceService {
    constructor(private prisma: PrismaService) { }

    async getSystemAlerts() {
        const exceptions = await this.prisma.logisticsException.findMany({
            where: { resolved: false },
            include: { booth: { select: { name: true } } },
            orderBy: { createdAt: 'desc' }
        });

        const openDisputes = await this.prisma.financeTicket.count({
            where: { status: 'OPEN' }
        });

        return {
            exceptions,
            openDisputesCount: openDisputes,
        };
    }

    async getBlockedIPs() {
        return this.prisma.blockedIP.findMany({
            orderBy: { createdAt: 'desc' },
            include: { booth: { select: { name: true } } }
        });
    }

    async unblockIP(id: string) {
        return this.prisma.blockedIP.delete({
            where: { id }
        });
    }

    async blockIP(ip: string, reason: string, boothId: string) {
        return this.prisma.blockedIP.create({
            data: {
                ip,
                reason,
                boothId
            }
        });
    }

    async getFinanceTickets() {
        return this.prisma.financeTicket.findMany({
            orderBy: { createdAt: 'desc' },
            include: { booth: { select: { name: true } } }
        });
    }

    async updateFinanceTicketStatus(id: string, status: string) {
        const ticket = await this.prisma.financeTicket.findUnique({ where: { id } });
        if (!ticket) throw new NotFoundException('Ticket not found');

        return this.prisma.financeTicket.update({
            where: { id },
            data: { status }
        });
    }

    async getUsers() {
        return this.prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
            orderBy: { createdAt: 'desc' }
        });
    }

    async updateUserRole(id: string, role: 'ADMIN' | 'BUSINESS' | 'CUSTOMER') {
        return this.prisma.user.update({
            where: { id },
            data: { role }
        });
    }
}
