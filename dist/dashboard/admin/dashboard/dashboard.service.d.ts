import { PrismaService } from '../../../prisma/prisma.service';
export declare class DashboardService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    getDashboardStats(): Promise<{
        success: boolean;
        data: {
            stats: {
                totalRevenue: string;
                activeExhibitors: string;
                pendingApprovals: string;
                globalTraffic: string;
            };
            approvalFeed: {
                name: string;
                owner: string;
                time: string;
                status: string;
            }[];
            serverHealth: {
                label: string;
                val: string;
                color: string;
            }[];
        };
    }>;
}
