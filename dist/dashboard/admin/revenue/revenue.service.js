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
exports.RevenueService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let RevenueService = class RevenueService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getRevenueStats() {
        const [totalOrders, totalTickets, recentOrders, disputedCount, blockedIPs, onlineScanners] = await Promise.all([
            this.prisma.order.aggregate({
                _sum: { totalAmount: true },
                _count: true
            }),
            this.prisma.ticket.count(),
            this.prisma.order.findMany({
                take: 10,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    totalAmount: true,
                    status: true,
                    createdAt: true,
                    user: {
                        select: { name: true, email: true }
                    },
                    booth: {
                        select: { name: true }
                    },
                },
            }),
            this.prisma.transaction.count({ where: { status: 'DISPUTED' } }),
            this.prisma.blockedIP.count(),
            this.prisma.scanner.count({ where: { status: 'ONLINE' } }),
        ]);
        const grossRevenue = Number(totalOrders._sum.totalAmount || 0);
        return {
            success: true,
            data: {
                totalRevenue: grossRevenue,
                totalOrders: totalOrders._count,
                totalTickets,
                recentOrders,
                platformCommission: grossRevenue * 0.1,
                security: {
                    disputedOrders: disputedCount,
                    chargebackRate: totalOrders._count > 0 ? (disputedCount / totalOrders._count) * 100 : 0,
                    blockedIPs,
                    onlineScanners,
                    systemStatus: onlineScanners > 0 ? 'HEALTHY' : 'DEGRADED',
                    escrowAmount: grossRevenue * 0.15,
                }
            }
        };
    }
};
exports.RevenueService = RevenueService;
exports.RevenueService = RevenueService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RevenueService);
//# sourceMappingURL=revenue.service.js.map