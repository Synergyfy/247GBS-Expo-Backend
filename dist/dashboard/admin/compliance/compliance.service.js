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
exports.ComplianceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let ComplianceService = class ComplianceService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async ensureConfig() {
        let config = await this.prisma.complianceConfig.findFirst({
            where: { id: 'singleton' }
        });
        if (!config) {
            config = await this.prisma.complianceConfig.create({
                data: { id: 'singleton' }
            });
        }
        return config;
    }
    async getComplianceStats() {
        try {
            const [verifiedUsers, pendingKYB, flaggedAccounts] = await Promise.all([
                this.prisma.user.count({
                    where: { kycChecks: { some: { status: 'APPROVED' } } }
                }),
                this.prisma.kYCCheck.count({
                    where: { type: 'BUSINESS', status: 'PENDING' }
                }),
                this.prisma.anomaly.count({
                    where: { resolved: false, priority: 'High' }
                }),
            ]);
            return {
                success: true,
                data: {
                    verifiedUsers: this.formatNumber(verifiedUsers),
                    pendingKYB,
                    flaggedAccounts,
                }
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to fetch compliance stats');
        }
    }
    async getKYCQueue() {
        try {
            const queue = await this.prisma.kYCCheck.findMany({
                where: { status: { in: ['PENDING', 'REVIEWING'] } },
                include: {
                    user: {
                        select: { name: true, email: true }
                    }
                },
                orderBy: { submittedAt: 'desc' },
                take: 50
            });
            const mapped = queue.map(q => ({
                id: q.id,
                name: q.user.name || q.user.email,
                type: q.documentType,
                date: this.getTimeAgo(q.submittedAt),
                status: q.status
            }));
            return {
                success: true,
                data: mapped
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to fetch KYC queue');
        }
    }
    async getComplianceConfig() {
        const config = await this.ensureConfig();
        return {
            success: true,
            data: config
        };
    }
    async updateComplianceConfig(data) {
        await this.ensureConfig();
        const updated = await this.prisma.complianceConfig.update({
            where: { id: 'singleton' },
            data: {
                gdprEnforced: data.gdprEnforced,
                dataRetentionMonths: data.dataRetentionMonths,
                sanctionScreeningEnabled: data.sanctionScreeningEnabled,
            }
        });
        return {
            success: true,
            data: updated
        };
    }
    async getDataRequests() {
        try {
            const requests = await this.prisma.dataRequest.findMany({
                where: { status: { in: ['PENDING', 'PROCESSING'] } },
                include: {
                    user: {
                        select: { email: true }
                    }
                },
                orderBy: { dueDate: 'asc' }
            });
            const mapped = requests.map(r => ({
                id: r.id,
                type: r.type,
                user: r.user.email,
                due: this.getTimeAgo(r.dueDate)
            }));
            return {
                success: true,
                data: mapped
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to fetch data requests');
        }
    }
    async getConsentLogs() {
        try {
            const logs = await this.prisma.consentLog.findMany({
                orderBy: { createdAt: 'desc' },
                take: 20
            });
            const mapped = logs.map(l => ({
                time: l.createdAt.toLocaleTimeString('en-GB'),
                ip: l.ipAddress || 'Unknown',
                action: l.action,
                type: l.type
            }));
            return {
                success: true,
                data: mapped
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to fetch consent logs');
        }
    }
    formatNumber(num) {
        if (num >= 1000)
            return (num / 1000).toFixed(1) + 'K';
        return num.toString();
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
exports.ComplianceService = ComplianceService;
exports.ComplianceService = ComplianceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ComplianceService);
//# sourceMappingURL=compliance.service.js.map