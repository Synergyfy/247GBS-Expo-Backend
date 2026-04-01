import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class ApprovalsService {
    constructor(private prisma: PrismaService) { }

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

    async approveEvent(id: string) {
        const event = await this.prisma.event.findUnique({ where: { id } });
        if (!event) throw new NotFoundException('Event not found');

        return this.prisma.event.update({
            where: { id },
            data: { status: 'PUBLISHED' },
        });
    }

    async rejectEvent(id: string) {
        const event = await this.prisma.event.findUnique({ where: { id } });
        if (!event) throw new NotFoundException('Event not found');

        // For now, rejection could just mean keeping it in DRAFT or deleting/marking it.
        // Let's just return a placeholder for rejection logic.
        return { message: 'Event rejected and remains in draft mode' };
    }

    async approveFinanceTicket(id: string) {
        const ticket = await this.prisma.financeTicket.findUnique({ where: { id } });
        if (!ticket) throw new NotFoundException('Finance ticket not found');

        return this.prisma.financeTicket.update({
            where: { id },
            data: { status: 'RESOLVED' },
        });
    }

    async rejectFinanceTicket(id: string) {
        const ticket = await this.prisma.financeTicket.findUnique({ where: { id } });
        if (!ticket) throw new NotFoundException('Finance ticket not found');

        return this.prisma.financeTicket.update({
            where: { id },
            data: { status: 'CLOSED' },
        });
    }
}
