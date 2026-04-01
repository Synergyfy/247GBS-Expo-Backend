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
exports.DemosService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let DemosService = class DemosService {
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
    async createDemo(userId, data) {
        const booth = await this.getBoothForUser(userId);
        return this.prisma.demo.create({
            data: {
                ...data,
                boothId: booth.id,
                eventId: data.eventId,
                startTime: new Date(data.startTime),
                endTime: data.endTime ? new Date(data.endTime) : undefined,
            },
        });
    }
    async getMyDemos(userId) {
        const booth = await this.getBoothForUser(userId);
        return this.prisma.demo.findMany({
            where: { boothId: booth.id },
            orderBy: { startTime: 'desc' },
        });
    }
    async getDemoById(userId, id) {
        const booth = await this.getBoothForUser(userId);
        const demo = await this.prisma.demo.findUnique({
            where: { id },
        });
        if (!demo || demo.boothId !== booth.id) {
            throw new common_1.NotFoundException('Demo not found or access denied');
        }
        return demo;
    }
    async updateDemo(userId, id, data) {
        await this.getDemoById(userId, id);
        return this.prisma.demo.update({
            where: { id },
            data: {
                ...data,
                startTime: data.startTime ? new Date(data.startTime) : undefined,
                endTime: data.endTime ? new Date(data.endTime) : undefined,
            },
        });
    }
    async deleteDemo(userId, id) {
        await this.getDemoById(userId, id);
        return this.prisma.demo.delete({
            where: { id },
        });
    }
    async startDemo(userId, id) {
        await this.getDemoById(userId, id);
        return this.prisma.demo.update({
            where: { id },
            data: { status: 'LIVE' },
        });
    }
    async endDemo(userId, id) {
        await this.getDemoById(userId, id);
        return this.prisma.demo.update({
            where: { id },
            data: { status: 'ENDED' },
        });
    }
    async getDemoAnalytics(userId, id) {
        const demo = await this.getDemoById(userId, id);
        return {
            views: demo.views,
            leads: demo.leads,
            interactions: demo.interactions,
            avgWatchTime: demo.avgWatchTime,
        };
    }
};
exports.DemosService = DemosService;
exports.DemosService = DemosService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DemosService);
//# sourceMappingURL=demos.service.js.map