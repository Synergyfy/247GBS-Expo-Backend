import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class EventsService {
    private readonly logger = new Logger(EventsService.name);

    constructor(private readonly prisma: PrismaService) { }

    async getDiscoveryEvents(userId: string) {
        try {
            const [events, userTickets] = await Promise.all([
                this.prisma.event.findMany({
                    include: {
                        ticketTiers: true,
                    },
                    orderBy: { startDate: 'asc' },
                }),
                this.prisma.ticket.findMany({
                    where: { userId },
                    select: { eventId: true }
                })
            ]);

            const joinedEventIds = new Set(userTickets.map(t => t.eventId));

            return {
                success: true,
                data: events.map(e => ({
                    id: e.id,
                    title: e.name,
                    date: `${e.startDate.toLocaleDateString()} - ${e.endDate.toLocaleDateString()}`,
                    location: e.location || 'Virtual Main Hall',
                    price: Number(e.price) > 0 ? `From £${e.price}` : 'Free Entry',
                    category: e.category,
                    isLive: e.status === 'PUBLISHED',
                    image: e.fullImage || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1000',
                    description: e.description || 'Experience cutting-edge tech and keynote speeches.',
                    benefits: e.benefits || ["Live Keynotes", "Networking Lounge"],
                    rating: Number(e.rating) || 4.5,
                    reviews: e.reviews || 0,
                    videoUrl: e.videoUrl || '#',
                    organizer: e.organizer || '247GBS Expo',
                    hasJoined: joinedEventIds.has(e.id),
                    tiers: e.ticketTiers.map(t => ({
                        id: t.id,
                        name: t.name,
                        price: Number(t.price),
                    }))
                }))
            };
        } catch (error) {
            this.logger.error(`Error getting discovery events: ${error.message}`);
            return { success: false, message: 'Failed to fetch events' };
        }
    }

    async rateEvent(userId: string, eventId: string, rating: number, review: string) {
        try {
            await this.prisma.event.update({
                where: { id: eventId },
                data: {
                    rating: { increment: rating },
                    reviews: { increment: 1 }
                }
            });
            // Also award points for feedback
            const wallet = await this.prisma.wallet.findUnique({ where: { userId } });
            if (wallet) {
                await this.prisma.wallet.update({
                    where: { userId },
                    data: {
                        points: { increment: 20 },
                        transactions: {
                            create: {
                                amount: 0,
                                type: 'REWARD',
                                description: `Feedback reward for event ${eventId}`,
                                status: 'COMPLETED'
                            }
                        }
                    }
                });
            }
            return { success: true, message: 'Thank you for your feedback!' };
        } catch (error) {
            this.logger.error(`Error rating event: ${error.message}`);
            return { success: false, message: 'Failed to submit rating' };
        }
    }

    async getSchedule(eventId?: string) {
        try {
            const sessions = await this.prisma.session.findMany({
                where: eventId ? { eventId } : {},
                include: {
                    speaker: true,
                    event: true
                },
                orderBy: { time: 'asc' }
            });

            return {
                success: true,
                data: sessions.map(s => ({
                    id: s.id,
                    time: s.time,
                    duration: "45 MIN", // Mock duration for now
                    title: s.title,
                    speaker: s.speaker?.name || 'Various Speakers',
                    role: s.speaker?.role || 'Panel Experts',
                    track: s.hall || 'Main Stage',
                    type: s.title.toLowerCase().includes('panel') ? 'Panel' : s.title.toLowerCase().includes('workshop') ? 'Workshop' : 'Keynote',
                    status: 'Upcoming',
                    isLive: false,
                    tags: s.speaker?.topic ? [s.speaker.topic] : ["General"]
                }))
            };
        } catch (error) {
            this.logger.error(`Error getting schedule: ${error.message}`);
            return { success: false, message: 'Failed to fetch schedule' };
        }
    }
}
