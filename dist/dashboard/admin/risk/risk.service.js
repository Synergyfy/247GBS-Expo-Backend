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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let RiskService = class RiskService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async ensureConfig() {
        let config = await this.prisma.riskConfig.findFirst({
            where: { id: 'singleton' }
        });
        if (!config) {
            config = await this.prisma.riskConfig.create({
                data: { id: 'singleton' }
            });
        }
        return config;
    }
    async getRiskStats() {
        try {
            const config = await this.ensureConfig();
            const [disputedCount, blockedIPsCount, anomaliesIn24h, highPriorityAnomalies] = await Promise.all([
                this.prisma.transaction.count({ where: { status: 'DISPUTED' } }),
                this.prisma.blockedIP.count(),
                this.prisma.anomaly.count({
                    where: {
                        createdAt: { gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }
                    }
                }),
                this.prisma.anomaly.count({
                    where: {
                        priority: { in: ['Critical', 'High'] },
                        resolved: false
                    }
                }),
            ]);
            const estimatedFraudSavings = (blockedIPsCount * 100) + (disputedCount * 50);
            return {
                success: true,
                data: {
                    highRiskEvents: highPriorityAnomalies,
                    velocityTriggers: anomaliesIn24h,
                    blockedAttempts: blockedIPsCount,
                    fraudSavings: estimatedFraudSavings,
                    threatLevel: highPriorityAnomalies > 5 ? 'HIGH' : highPriorityAnomalies > 0 ? 'MEDIUM' : 'LOW',
                }
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to fetch risk stats');
        }
    }
    async getAnomalies() {
        try {
            const anomalies = await this.prisma.anomaly.findMany({
                take: 20,
                orderBy: { createdAt: 'desc' },
                include: {
                    user: {
                        select: { name: true, email: true }
                    }
                }
            });
            const mapped = anomalies.map(a => ({
                id: a.id,
                title: a.title,
                desc: a.description,
                priority: a.priority,
                time: this.getTimeAgo(a.createdAt),
                type: a.type,
                metadata: a.metadata,
                resolved: a.resolved
            }));
            return {
                success: true,
                data: mapped
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to fetch anomalies');
        }
    }
    async getDetectionRules() {
        const config = await this.ensureConfig();
        return {
            success: true,
            data: [
                {
                    id: 'velocity',
                    name: "Velocity Limits",
                    enabled: true,
                    threshold: `${config.velocityLimit}/sec`,
                    description: "Tracks rapid transaction attempts from a single source."
                },
                {
                    id: 'ip_blocking',
                    name: "IP Blacklisting",
                    enabled: config.ipBlockingEnabled,
                    totalBlocked: await this.prisma.blockedIP.count(),
                    description: "Prevents access from known malicious IP ranges."
                },
                {
                    id: 'geo_anomaly',
                    name: "Geo-Anomaly Detection",
                    enabled: config.geoAnomalyEnabled,
                    description: "Alerts when a user travels impossibly fast across locations."
                },
                {
                    id: 'device_fingerprinting',
                    name: "Device Fingerprinting",
                    enabled: config.deviceFingerprinting,
                    description: "Identifies recurring fraudulent devices across accounts."
                },
            ]
        };
    }
    async updateRiskConfig(data) {
        await this.ensureConfig();
        const updated = await this.prisma.riskConfig.update({
            where: { id: 'singleton' },
            data: {
                velocityLimit: data.velocityLimit,
                ipBlockingEnabled: data.ipBlockingEnabled,
                geoAnomalyEnabled: data.geoAnomalyEnabled,
                deviceFingerprinting: data.deviceFingerprinting,
            }
        });
        return {
            success: true,
            data: updated
        };
    }
    async getScoringMatrix() {
        return {
            success: true,
            data: [
                { category: "Business Entity", factors: ["Credit Score", "Years in Operation", "Complaint Ratio"], score: 85 },
                { category: "Event Listing", factors: ["Content Clarity", "Ticket Price Variance", "Refund Policy"], score: 92 },
                { category: "User / Transaction", factors: ["Device Trust", "IP Geolocation", "Purchase Velocity"], score: 64 },
            ]
        };
    }
    async getModelHealth() {
        const config = await this.ensureConfig();
        return {
            success: true,
            data: {
                falsePositives: `${config.falsePositives}%`,
                fraudCaptureRate: `${config.fraudCaptureRate}%`,
                lastRetrained: this.getTimeAgo(config.lastModelRetrain),
                status: 'HEALTHY'
            }
        };
    }
    async logAnomaly(data) {
        try {
            return await this.prisma.anomaly.create({
                data: {
                    title: data.title,
                    description: data.description,
                    type: data.type,
                    priority: data.priority || 'Medium',
                    userId: data.userId,
                    ipAddress: data.ipAddress,
                    metadata: data.metadata || {}
                }
            });
        }
        catch (error) {
            console.error('Failed to log anomaly', error);
        }
    }
    getTimeAgo(date) {
        const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
        let interval = seconds / 31536000;
        if (interval > 1)
            return Math.floor(interval) + "y ago";
        interval = seconds / 2592000;
        if (interval > 1)
            return Math.floor(interval) + "mo ago";
        interval = seconds / 86400;
        if (interval > 1)
            return Math.floor(interval) + "d ago";
        interval = seconds / 3600;
        if (interval > 1)
            return Math.floor(interval) + "h ago";
        interval = seconds / 60;
        if (interval > 1)
            return Math.floor(interval) + "m ago";
        return "Just now";
    }
};
exports.RiskService = RiskService;
exports.RiskService = RiskService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RiskService);
//# sourceMappingURL=risk.service.js.map