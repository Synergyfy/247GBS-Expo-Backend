import { PrismaService } from '../../prisma/prisma.service';
export declare class AdminService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    getPendingApprovals(): Promise<{
        success: boolean;
        data: never[];
    }>;
    getProfile(userId: string): Promise<{
        success: boolean;
        data: {
            id: string;
            email: string;
            name: string | null;
            role: import("@prisma/client").$Enums.Role;
        } | null;
    }>;
    approveItem(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
    rejectItem(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
    getAllBusinesses(): Promise<{
        success: boolean;
        data: {
            id: string;
            name: string;
            ownerName: string | null;
            email: string;
            category: string;
            location: string;
            website: string | null;
            phoneNumber: string | null;
            joinedAt: Date;
            revenue: number;
            boothId: string | null;
        }[];
        stats: {
            total: number;
            totalRevenue: number;
        };
    }>;
    getAllUsers(): Promise<{
        success: boolean;
        data: {
            id: string;
            email: string;
            name: string | null;
            role: import("@prisma/client").$Enums.Role;
            createdAt: Date;
        }[];
    }>;
    getPassPlans(): Promise<{
        success: boolean;
        data: never[];
    }>;
    getSystemHealth(): Promise<{
        success: boolean;
        data: {
            status: string;
            uptime: number;
            timestamp: string;
        };
    }>;
    getNews(): Promise<{
        success: boolean;
        data: never[];
    }>;
    getTickerItems(): Promise<{
        success: boolean;
        data: never[];
    }>;
    getConfiguration(): Promise<{
        success: boolean;
        data: {};
    }>;
    getAuditLogs(): Promise<{
        success: boolean;
        data: never[];
    }>;
    getReports(): Promise<{
        success: boolean;
        data: never[];
    }>;
    getDisputes(): Promise<{
        success: boolean;
        data: never[];
    }>;
    getGovernance(): Promise<{
        success: boolean;
        data: {
            parameters: {
                refundWindow: number;
                ticketValidity: number;
                pointsRatio: number;
                redemptionValue: number;
                enforceMFA: boolean;
                geoFencing: boolean;
            };
            financial: {
                platformCommission: number;
                affiliateShare: number;
                globalVAT: number;
            };
            ecosystem: {
                api: {
                    rateLimit: number;
                    allowWebhooks: boolean;
                    sandboxMode: boolean;
                };
            };
            templates: {
                id: string;
                name: string;
                access: string;
                minPrice: number;
                maxPrice: number;
                priceRange: string;
                status: string;
                description: string | null;
            }[];
        };
    }>;
    updateGovernance(data: any): Promise<{
        success: boolean;
        message: string;
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            refundWindow: number;
            ticketValidity: number;
            pointsRatio: number;
            redemptionValue: number;
            enforceMFA: boolean;
            geoFencing: boolean;
            platformCommission: number;
            affiliateShare: number;
            globalVAT: number;
            apiRateLimit: number;
            allowWebhooks: boolean;
            sandboxMode: boolean;
        };
    }>;
    createGovernanceTemplate(data: {
        name: string;
        access: string;
        minPrice: number;
        maxPrice: number;
        description?: string;
    }): Promise<{
        success: boolean;
        data: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            status: string;
            access: string;
            minPrice: number;
            maxPrice: number;
        };
    }>;
    deleteGovernanceTemplate(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
