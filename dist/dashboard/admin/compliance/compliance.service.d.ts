import { PrismaService } from '../../../prisma/prisma.service';
export declare class ComplianceService {
    private prisma;
    constructor(prisma: PrismaService);
    private ensureConfig;
    getComplianceStats(): Promise<{
        success: boolean;
        data: {
            verifiedUsers: string;
            pendingKYB: number;
            flaggedAccounts: number;
        };
    }>;
    getKYCQueue(): Promise<{
        success: boolean;
        data: {
            id: string;
            name: string;
            type: string;
            date: string;
            status: string;
        }[];
    }>;
    getComplianceConfig(): Promise<{
        success: boolean;
        data: {
            id: string;
            updatedAt: Date;
            gdprEnforced: boolean;
            dataRetentionMonths: number;
            sanctionScreeningEnabled: boolean;
            lastAuditAt: Date;
        };
    }>;
    updateComplianceConfig(data: any): Promise<{
        success: boolean;
        data: {
            id: string;
            updatedAt: Date;
            gdprEnforced: boolean;
            dataRetentionMonths: number;
            sanctionScreeningEnabled: boolean;
            lastAuditAt: Date;
        };
    }>;
    getDataRequests(): Promise<{
        success: boolean;
        data: {
            id: string;
            type: string;
            user: string;
            due: string;
        }[];
    }>;
    getConsentLogs(): Promise<{
        success: boolean;
        data: {
            time: string;
            ip: string;
            action: string;
            type: string;
        }[];
    }>;
    private formatNumber;
    private getTimeAgo;
}
