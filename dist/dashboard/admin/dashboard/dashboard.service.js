"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var DashboardService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
const os = __importStar(require("os"));
let DashboardService = DashboardService_1 = class DashboardService {
    prisma;
    logger = new common_1.Logger(DashboardService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDashboardStats() {
        const startTime = Date.now();
        try {
            const revenueResult = await this.prisma.order.aggregate({
                _sum: { totalAmount: true },
                where: { status: { in: ['FULFILLED', 'CONFIRMED', 'SHIPPED', 'PICKED_UP', 'READY', 'PENDING'] } }
            });
            const rawRev = revenueResult._sum.totalAmount ? Number(revenueResult._sum.totalAmount) : 0;
            const totalRevenue = rawRev >= 1000000
                ? `£${(rawRev / 1000000).toFixed(2)}M`
                : rawRev >= 1000
                    ? `£${(rawRev / 1000).toFixed(1)}K`
                    : `£${rawRev.toFixed(0)}`;
            const activeExhibitors = await this.prisma.booth.count();
            const pendingApprovals = await this.prisma.supportChatSession.count({
                where: { status: 'OPEN' }
            });
            const trafficResult = await this.prisma.channelVisit.count();
            const globalTraffic = trafficResult >= 1000000
                ? `${(trafficResult / 1000000).toFixed(1)}M`
                : trafficResult >= 1000
                    ? `${(trafficResult / 1000).toFixed(1)}K`
                    : `${trafficResult}`;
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
                if (diffDays > 0)
                    timeStr = `${diffDays}d ago`;
                else if (diffHours > 0)
                    timeStr = `${diffHours}h ago`;
                return {
                    name: booth.name,
                    owner: booth.owner?.name || 'Unknown',
                    time: timeStr,
                    status: diffDays < 1 ? "New" : "Active"
                };
            });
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
        }
        catch (error) {
            this.logger.error('Failed to get dashboard stats', error);
            throw error;
        }
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = DashboardService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map