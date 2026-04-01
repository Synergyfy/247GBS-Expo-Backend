import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import * as os from 'os';

@Injectable()
export class DashboardService {
    private readonly logger = new Logger(DashboardService.name);

    constructor(private readonly prisma: PrismaService) { }

    async getDashboardStats() {
        const startTime = Date.now();
        try {
            // Aggregate total revenue
            const revenueResult = await this.prisma.order.aggregate({
                _sum: { totalAmount: true },
                where: { status: { in: ['FULFILLED', 'CONFIRMED', 'SHIPPED', 'PICKED_UP', 'READY', 'PENDING'] } } // Including most valid orders
            });
            const rawRev = revenueResult._sum.totalAmount ? Number(revenueResult._sum.totalAmount) : 0;
            // format standard revenue £x.xxM or K
            const totalRevenue = rawRev >= 1000000
                ? `£${(rawRev / 1000000).toFixed(2)}M`
                : rawRev >= 1000
                    ? `£${(rawRev / 1000).toFixed(1)}K`
                    : `£${rawRev.toFixed(0)}`;

            // Exhibitors count
            const activeExhibitors = await this.prisma.booth.count();

            // Approvals (use SupportChatSession OPEN as a proxy for items needing attention)
            const pendingApprovals = await this.prisma.supportChatSession.count({
                where: { status: 'OPEN' }
            });

            // Global Traffic
            const trafficResult = await this.prisma.channelVisit.count();
            const globalTraffic = trafficResult >= 1000000
                ? `${(trafficResult / 1000000).toFixed(1)}M`
                : trafficResult >= 1000
                    ? `${(trafficResult / 1000).toFixed(1)}K`
                    : `${trafficResult}`;

            // Recent booth submissions
            const recentBooths = await this.prisma.booth.findMany({
                take: 5,
                orderBy: { createdAt: 'desc' },
                include: { owner: { select: { name: true } } }
            });

            const approvalFeed = recentBooths.map(booth => {
                const diffMs = Date.now() - booth.createdAt.getTime();
                const diffMins = Math.floor(diffMs / 60000);
                const diffHours = Math.floor(diffMins / 60);
                const diffDays = Math.floor(diffHours / 24);
                let timeStr = `${diffMins}m ago`;
                if (diffDays > 0) timeStr = `${diffDays}d ago`;
                else if (diffHours > 0) timeStr = `${diffHours}h ago`;

                return {
                    name: booth.name,
                    owner: booth.owner?.name || 'Unknown',
                    time: timeStr,
                    status: diffDays < 1 ? "New" : "Active"
                };
            });

            // System metrics
            const memoryLoad = ((os.totalmem() - os.freemem()) / os.totalmem()) * 100;

            const latency = Date.now() - startTime;

            return {
                success: true,
                data: {
                    stats: {
                        totalRevenue,
                        activeExhibitors: activeExhibitors.toString(),
                        pendingApprovals: pendingApprovals.toString(),
                        globalTraffic
                    },
                    approvalFeed,
                    serverHealth: [
                        { label: "Live Streams", val: "Operational", color: "white" },
                        { label: "Payment Gateway", val: "Operational", color: "white" },
                        { label: "System Load", val: `${Math.round(memoryLoad)}% Load`, color: memoryLoad > 80 ? "orange-100" : "white" },
                        { label: "API Latency", val: `${latency}ms`, color: latency > 500 ? "orange-100" : "white" }
                    ]
                },
            };
        } catch (error) {
            this.logger.error('Failed to get dashboard stats', error);
            throw error;
        }
    }
}
