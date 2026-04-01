import { Injectable, NotFoundException, BadRequestException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class VerificationService {
  constructor(private prisma: PrismaService) {}

  private async getBoothForUser(userId: string) {
    const booth = await this.prisma.booth.findUnique({
      where: { ownerId: userId },
    });
    if (!booth) throw new NotFoundException('Business booth not found');
    return booth;
  }

  async verifyTicket(userId: string, eventId: string, ticketCode: string) {
    const booth = await this.getBoothForUser(userId);

    // Find ticket by ID or custom field (if exists). 
    // The frontend uses "Passport ID" which seems to be the ticket ID.
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: ticketCode },
      include: { 
        user: { select: { name: true } },
        tier: { select: { name: true } }
      },
    });

    if (!ticket) throw new NotFoundException('Invalid Ticket');
    if (ticket.eventId !== eventId) throw new BadRequestException('Ticket not valid for this event');
    
    // In this app, a ticket can be scanned multiple times at different booths? 
    // Usually yes for booth tracking, but maybe only once for entry.
    // I'll record a CheckIn regardless.
    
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

  async getStats(userId: string, eventId: string) {
    const booth = await this.getBoothForUser(userId);

    // Zone Occupancy: Number of unique tickets checked in at this booth
    const uniqueCheckIns = await this.prisma.checkIn.groupBy({
      by: ['ticketId'],
      where: { boothId: booth.id },
    });

    // Capacity (from event or booth-specific setting?) 
    // The frontend shows "Virtual Hall A: 842 / 5000"
    const event = await this.prisma.event.findUnique({ where: { id: eventId } });
    const capacity = event?.capacity || 5000;

    // Recent Check-ins for Live Log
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
}
