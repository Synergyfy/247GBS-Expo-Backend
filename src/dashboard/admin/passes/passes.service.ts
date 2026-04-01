import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreatePassDto, UpdatePassDto } from './dto/create-pass.dto';

@Injectable()
export class PassesService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll() {
        const tiers = await this.prisma.ticketTier.findMany({
            include: { event: { select: { name: true } } },
            orderBy: { createdAt: 'desc' },
        });

        // Map to the format expected by the frontend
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

    async findOne(id: string) {
        const tier = await this.prisma.ticketTier.findUnique({
            where: { id },
            include: { event: { select: { name: true } } },
        });

        if (!tier) {
            throw new NotFoundException(`Pass with ID ${id} not found`);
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

    async create(dto: CreatePassDto) {
        let { name, description, price, quantity, type, features, isPopular, eventId } = dto;
        
        // Ensure a default event exists since the database is currently empty
        // This prevents the P2003 Foreign Key constraint error
        if (eventId === 'default-event-id') {
            const defaultEvent = await this.prisma.event.findFirst();
            if (!defaultEvent) {
                // Create a placeholder event so the system can work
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
            } else {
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
        } catch (error) {
            console.error('Error creating ticket tier:', error);
            throw error;
        }
    }

    async update(id: string, dto: UpdatePassDto) {
        const tier = await this.prisma.ticketTier.findUnique({ where: { id } });

        if (!tier) {
            throw new NotFoundException(`Pass with ID ${id} not found`);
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

    async remove(id: string) {
        const tier = await this.prisma.ticketTier.findUnique({ where: { id } });

        if (!tier) {
            throw new NotFoundException(`Pass with ID ${id} not found`);
        }

        await this.prisma.ticketTier.delete({ where: { id } });

        return {
            success: true,
            message: 'Pass deleted successfully'
        };
    }
}
