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
exports.PassesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let PassesService = class PassesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        const tiers = await this.prisma.ticketTier.findMany({
            include: { event: { select: { name: true } } },
            orderBy: { createdAt: 'desc' },
        });
        return {
            success: true,
            data: tiers.map(t => ({
                id: t.id,
                name: t.name,
                description: t.description,
                price: Number(t.price),
                quantity: t.quantity,
                type: t.type,
                features: t.features,
                isPopular: t.isPopular,
                status: t.status,
                eventName: t.event?.name,
                eventId: t.eventId,
                createdAt: t.createdAt,
            }))
        };
    }
    async findOne(id) {
        const tier = await this.prisma.ticketTier.findUnique({
            where: { id },
            include: { event: { select: { name: true } } },
        });
        if (!tier) {
            throw new common_1.NotFoundException(`Pass with ID ${id} not found`);
        }
        return {
            success: true,
            data: {
                ...tier,
                price: Number(tier.price),
                eventName: tier.event?.name,
            }
        };
    }
    async create(dto) {
        let { name, description, price, quantity, type, features, isPopular, eventId } = dto;
        if (eventId === 'default-event-id') {
            const defaultEvent = await this.prisma.event.findFirst();
            if (!defaultEvent) {
                const dummyEvent = await this.prisma.event.create({
                    data: {
                        name: 'Default Event',
                        startDate: new Date(),
                        endDate: new Date(Date.now() + 86400000),
                        category: 'General',
                        type: 'SQUARE',
                        organizer: 'System',
                        status: 'PUBLISHED'
                    }
                });
                eventId = dummyEvent.id;
            }
            else {
                eventId = defaultEvent.id;
            }
        }
        try {
            const tier = await this.prisma.ticketTier.create({
                data: {
                    name,
                    description,
                    price: Number(price),
                    quantity,
                    type,
                    features: features || [],
                    isPopular: isPopular || false,
                    eventId,
                }
            });
            return {
                success: true,
                data: {
                    ...tier,
                    price: Number(tier.price)
                }
            };
        }
        catch (error) {
            console.error('Error creating ticket tier:', error);
            throw error;
        }
    }
    async update(id, dto) {
        const tier = await this.prisma.ticketTier.findUnique({ where: { id } });
        if (!tier) {
            throw new common_1.NotFoundException(`Pass with ID ${id} not found`);
        }
        const { name, description, price, quantity, type, features, isPopular } = dto;
        const updated = await this.prisma.ticketTier.update({
            where: { id },
            data: {
                ...(name !== undefined && { name }),
                ...(description !== undefined && { description }),
                ...(price !== undefined && { price: Number(price) }),
                ...(quantity !== undefined && { quantity }),
                ...(type !== undefined && { type }),
                ...(features !== undefined && { features }),
                ...(isPopular !== undefined && { isPopular }),
            }
        });
        return {
            success: true,
            data: {
                ...updated,
                price: Number(updated.price)
            }
        };
    }
    async remove(id) {
        const tier = await this.prisma.ticketTier.findUnique({ where: { id } });
        if (!tier) {
            throw new common_1.NotFoundException(`Pass with ID ${id} not found`);
        }
        await this.prisma.ticketTier.delete({ where: { id } });
        return {
            success: true,
            message: 'Pass deleted successfully'
        };
    }
};
exports.PassesService = PassesService;
exports.PassesService = PassesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PassesService);
//# sourceMappingURL=passes.service.js.map