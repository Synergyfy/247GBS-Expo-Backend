import { RevenueService } from './revenue.service';
export declare class RevenueController {
    private readonly revenueService;
    constructor(revenueService: RevenueService);
    getStats(): Promise<{
        success: boolean;
        data: {
            totalRevenue: number;
            totalOrders: number;
            totalTickets: number;
            recentOrders: {
                user: {
                    email: string;
                    name: string | null;
                };
                booth: {
                    name: string;
                };
                id: string;
                createdAt: Date;
                status: import("@prisma/client").$Enums.OrderStatus;
                totalAmount: import("@prisma/client/runtime/library").Decimal;
            }[];
            platformCommission: number;
            security: {
                disputedOrders: number;
                chargebackRate: number;
                blockedIPs: number;
                onlineScanners: number;
                systemStatus: string;
                escrowAmount: number;
            };
        };
    }>;
}
