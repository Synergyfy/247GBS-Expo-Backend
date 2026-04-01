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
exports.VerificationService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let VerificationService = class VerificationService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getBoothForUser(userId) {
        const booth = await this.prisma.booth.findUnique({
            where: { ownerId: userId },
        });
        if (!booth)
            throw new common_1.NotFoundException('Business booth not found');
        return booth;
    }
    async verifyTicket(userId, eventId, ticketCode) {
        const booth = await this.getBoothForUser(userId);
        const ticket = await this.prisma.ticket.findUnique({
            where: { id: ticketCode },
            include: {
                user: { select: { name: true } },
                tier: { select: { name: true } }
            },
        });
        if (!ticket)
            throw new common_1.NotFoundException('Invalid Ticket');
        if (ticket.eventId !== eventId)
            throw new common_1.BadRequestException('Ticket not valid for this event');
        const checkIn = await this.prisma.checkIn.create({
            data: {
                ticketId: ticket.id,
                boothId: booth.id,
            },
            include: {
                ticket: {
                    include: {
                        user: { select: { name: true } },
                        tier: { select: { name: true } }
                    }
                }
            }
        });
        return {
            status: 'Success',
            user: ticket.user.name || 'John Doe',
            ticketType: ticket.tier?.name || 'GENRAL PASS',
            id: ticket.id,
            timestamp: checkIn.timestamp.toLocaleTimeString(),
        };
    }
    async getStats(userId, eventId) {
        const booth = await this.getBoothForUser(userId);
        const uniqueCheckIns = await this.prisma.checkIn.groupBy({
            by: ['ticketId'],
            where: { boothId: booth.id },
        });
        const event = await this.prisma.event.findUnique({ where: { id: eventId } });
        const capacity = event?.capacity || 5000;
        const recentLogs = await this.prisma.checkIn.findMany({
            where: { boothId: booth.id },
            include: {
                ticket: {
                    include: {
                        user: { select: { name: true } },
                        tier: { select: { name: true } }
                    }
                }
            },
            orderBy: { timestamp: 'desc' },
            take: 10,
        });
        return {
            occupancy: {
                current: uniqueCheckIns.length,
                total: capacity,
            },
            liveLog: recentLogs.map(log => ({
                user: log.ticket.user.name || 'Unknown',
                ticketType: log.ticket.tier?.name || 'General Access',
                timestamp: log.timestamp.toLocaleTimeString(),
            })),
        };
    }
};
exports.VerificationService = VerificationService;
exports.VerificationService = VerificationService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], VerificationService);
//# sourceMappingURL=verification.service.js.map