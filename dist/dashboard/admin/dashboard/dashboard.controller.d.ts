import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private readonly dashboardService;
    constructor(dashboardService: DashboardService);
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
