import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class RevenueService {
    constructor(private prisma: PrismaService) { }

    async getRevenueStats() {
        // Fetch aggregations for both Orders and Tickets (the core revenue streams)
        const [totalOrders, totalTickets, recentOrders, disputedCount, blockedIPs, onlineScanners] = await Promise.all([
            // Order volume
            this.prisma.order.aggregate({
                _sum: { totalAmount: true },
                _count: true
            }),
            // Ticket units
            this.prisma.ticket.count(),
            // Recent transactions for the ledger
            this.prisma.order.findMany({
                take: 10,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    totalAmount: true,
                    status: true,
                    createdAt: true,
                    user: {
                        select: { name: true, email: true }
                    },
                    booth: {
                        select: { name: true }
                    },
                },
            }),
            // Security / Risk stats
            this.prisma.transaction.count({ where: { status: 'DISPUTED' } }),
            this.prisma.blockedIP.count(),
            this.prisma.scanner.count({ where: { status: 'ONLINE' } }),
        ]);

        const grossRevenue = Number(totalOrders._sum.totalAmount || 0);

        return {
            success: true,
            data: {
                totalRevenue: grossRevenue,
                totalOrders: totalOrders._count,
                totalTickets,
                recentOrders,
                platformCommission: grossRevenue * 0.1, // 10% standard platform cut
                security: {
                    disputedOrders: disputedCount,
                    chargebackRate: totalOrders._count > 0 ? (disputedCount / totalOrders._count) * 100 : 0,
                    blockedIPs,
                    onlineScanners,
                    systemStatus: onlineScanners > 0 ? 'HEALTHY' : 'DEGRADED',
                    escrowAmount: grossRevenue * 0.15, // Mocking escrow as 15% of gross for now
                }
            }
        };
    }
}
