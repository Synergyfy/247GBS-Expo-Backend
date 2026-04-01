import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class VisitorsService {
    private readonly logger = new Logger(VisitorsService.name);

    constructor(private readonly prisma: PrismaService) {}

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

    async getAllVisitors(page: number = 1, limit: number = 50) {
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
}
