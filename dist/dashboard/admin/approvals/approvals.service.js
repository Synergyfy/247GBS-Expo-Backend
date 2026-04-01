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
exports.ApprovalsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let ApprovalsService = class ApprovalsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getPendingApprovals() {
        const pendingEvents = await this.prisma.event.findMany({
            where: { status: 'DRAFT' },
            select: {
                id: true,
                name: true,
                type: true,
                organizer: true,
                createdAt: true,
            },
        });
        const pendingFinanceTickets = await this.prisma.financeTicket.findMany({
            where: { status: 'OPEN' },
            include: {
                booth: {
                    select: {
                        name: true,
                    },
                },
            },
        });
        return {
            events: pendingEvents,
            financeTickets: pendingFinanceTickets,
        };
    }
    async approveEvent(id) {
        const event = await this.prisma.event.findUnique({ where: { id } });
        if (!event)
            throw new common_1.NotFoundException('Event not found');
        return this.prisma.event.update({
            where: { id },
            data: { status: 'PUBLISHED' },
        });
    }
    async rejectEvent(id) {
        const event = await this.prisma.event.findUnique({ where: { id } });
        if (!event)
            throw new common_1.NotFoundException('Event not found');
        return { message: 'Event rejected and remains in draft mode' };
    }
    async approveFinanceTicket(id) {
        const ticket = await this.prisma.financeTicket.findUnique({ where: { id } });
        if (!ticket)
            throw new common_1.NotFoundException('Finance ticket not found');
        return this.prisma.financeTicket.update({
            where: { id },
            data: { status: 'RESOLVED' },
        });
    }
    async rejectFinanceTicket(id) {
        const ticket = await this.prisma.financeTicket.findUnique({ where: { id } });
        if (!ticket)
            throw new common_1.NotFoundException('Finance ticket not found');
        return this.prisma.financeTicket.update({
            where: { id },
            data: { status: 'CLOSED' },
        });
    }
};
exports.ApprovalsService = ApprovalsService;
exports.ApprovalsService = ApprovalsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ApprovalsService);
//# sourceMappingURL=approvals.service.js.map