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
exports.GovernanceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let GovernanceService = class GovernanceService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSystemAlerts() {
        const exceptions = await this.prisma.logisticsException.findMany({
            where: { resolved: false },
            include: { booth: { select: { name: true } } },
            orderBy: { createdAt: 'desc' }
        });
        const openDisputes = await this.prisma.financeTicket.count({
            where: { status: 'OPEN' }
        });
        return {
            exceptions,
            openDisputesCount: openDisputes,
        };
    }
    async getBlockedIPs() {
        return this.prisma.blockedIP.findMany({
            orderBy: { createdAt: 'desc' },
            include: { booth: { select: { name: true } } }
        });
    }
    async unblockIP(id) {
        return this.prisma.blockedIP.delete({
            where: { id }
        });
    }
    async blockIP(ip, reason, boothId) {
        return this.prisma.blockedIP.create({
            data: {
                ip,
                reason,
                boothId
            }
        });
    }
    async getFinanceTickets() {
        return this.prisma.financeTicket.findMany({
            orderBy: { createdAt: 'desc' },
            include: { booth: { select: { name: true } } }
        });
    }
    async updateFinanceTicketStatus(id, status) {
        const ticket = await this.prisma.financeTicket.findUnique({ where: { id } });
        if (!ticket)
            throw new common_1.NotFoundException('Ticket not found');
        return this.prisma.financeTicket.update({
            where: { id },
            data: { status }
        });
    }
    async getUsers() {
        return this.prisma.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async updateUserRole(id, role) {
        return this.prisma.user.update({
            where: { id },
            data: { role }
        });
    }
};
exports.GovernanceService = GovernanceService;
exports.GovernanceService = GovernanceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GovernanceService);
//# sourceMappingURL=governance.service.js.map