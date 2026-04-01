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
var EventsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let EventsService = EventsService_1 = class EventsService {
    prisma;
    logger = new common_1.Logger(EventsService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDiscoveryEvents(userId) {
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
        }
        catch (error) {
            this.logger.error(`Error getting discovery events: ${error.message}`);
            return { success: false, message: 'Failed to fetch events' };
        }
    }
    async rateEvent(userId, eventId, rating, review) {
        try {
            await this.prisma.event.update({
                where: { id: eventId },
                data: {
                    rating: { increment: rating },
                    reviews: { increment: 1 }
                }
            });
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
        }
        catch (error) {
            this.logger.error(`Error rating event: ${error.message}`);
            return { success: false, message: 'Failed to submit rating' };
        }
    }
    async getSchedule(eventId) {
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
                    duration: "45 MIN",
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
        }
        catch (error) {
            this.logger.error(`Error getting schedule: ${error.message}`);
            return { success: false, message: 'Failed to fetch schedule' };
        }
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = EventsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EventsService);
//# sourceMappingURL=events.service.js.map