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
var VisitorsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisitorsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let VisitorsService = VisitorsService_1 = class VisitorsService {
    prisma;
    logger = new common_1.Logger(VisitorsService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getVisitors() {
        const [totalVisitors, scannedIn, recentVisitors, byEvent] = await Promise.all([
            this.prisma.ticket.count(),
            this.prisma.ticket.count({ where: { scanned: true } }),
            this.prisma.ticket.findMany({
                take: 20,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    type: true,
                    scanned: true,
                    scannedAt: true,
                    price: true,
                    channel: true,
                    createdAt: true,
                    user: { select: { id: true, name: true, email: true } },
                    event: { select: { id: true, name: true } },
                },
            }),
            this.prisma.ticket.groupBy({
                by: ['eventId'],
                _count: { id: true },
                orderBy: { _count: { id: 'desc' } },
                take: 5,
            }),
        ]);
        return {
            success: true,
            data: {
                stats: {
                    totalVisitors,
                    scannedIn,
                    pending: totalVisitors - scannedIn,
                    scanRate: totalVisitors > 0 ? Math.round((scannedIn / totalVisitors) * 100) : 0,
                },
                recentVisitors,
                topEventIds: byEvent,
            },
        };
    }
    async getAllVisitors(page = 1, limit = 50) {
        const skip = (page - 1) * limit;
        const [visitors, total] = await Promise.all([
            this.prisma.ticket.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    type: true,
                    scanned: true,
                    scannedAt: true,
                    price: true,
                    channel: true,
                    createdAt: true,
                    user: { select: { id: true, name: true, email: true } },
                    event: { select: { id: true, name: true } },
                },
            }),
            this.prisma.ticket.count()
        ]);
        return {
            success: true,
            data: visitors,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }
};
exports.VisitorsService = VisitorsService;
exports.VisitorsService = VisitorsService = VisitorsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], VisitorsService);
//# sourceMappingURL=visitors.service.js.map