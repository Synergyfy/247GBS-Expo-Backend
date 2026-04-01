import { PrismaService } from '../../../prisma/prisma.service';
export declare class RiskService {
    private prisma;
    constructor(prisma: PrismaService);
    private ensureConfig;
    getRiskStats(): Promise<{
        success: boolean;
        data: {
            highRiskEvents: number;
            velocityTriggers: number;
            blockedAttempts: number;
            fraudSavings: number;
            threatLevel: string;
        };
    }>;
    getAnomalies(): Promise<{
        success: boolean;
        data: {
            id: string;
            title: string;
            desc: string;
            priority: string;
            time: string;
            type: string;
            metadata: import("@prisma/client/runtime/library").JsonValue;
            resolved: boolean;
        }[];
    }>;
    getDetectionRules(): Promise<{
        success: boolean;
        data: ({
            id: string;
            name: string;
            enabled: boolean;
            threshold: string;
            description: string;
            totalBlocked?: undefined;
        } | {
            id: string;
            name: string;
            enabled: boolean;
            totalBlocked: number;
            description: string;
            threshold?: undefined;
        } | {
            id: string;
            name: string;
            enabled: boolean;
            description: string;
            threshold?: undefined;
            totalBlocked?: undefined;
        })[];
    }>;
    updateRiskConfig(data: any): Promise<{
        success: boolean;
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            velocityLimit: number;
            ipBlockingEnabled: boolean;
            geoAnomalyEnabled: boolean;
            deviceFingerprinting: boolean;
            fraudCaptureRate: number;
            falsePositives: number;
            lastModelRetrain: Date;
        };
    }>;
    getScoringMatrix(): Promise<{
        success: boolean;
        data: {
            category: string;
            factors: string[];
            score: number;
        }[];
    }>;
    getModelHealth(): Promise<{
        success: boolean;
        data: {
            falsePositives: string;
            fraudCaptureRate: string;
            lastRetrained: string;
            status: string;
        };
    }>;
    logAnomaly(data: {
        title: string;
        description: string;
        type: string;
        priority?: string;
        userId?: string;
        ipAddress?: string;
        metadata?: any;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        description: string;
        title: string;
        userId: string | null;
        ipAddress: string | null;
        resolved: boolean;
        priority: string;
        metadata: import("@prisma/client/runtime/library").JsonValue | null;
    } | undefined>;
    private getTimeAgo;
}
