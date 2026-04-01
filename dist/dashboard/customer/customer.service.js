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
var CustomerService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let CustomerService = CustomerService_1 = class CustomerService {
    prisma;
    logger = new common_1.Logger(CustomerService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSummary(userId) {
        try {
            const [user, wallet, nextSessions, activeTicketsCount] = await Promise.all([
                this.prisma.user.findUnique({
                    where: { id: userId },
                    include: {
                        tickets: {
                            where: { scanned: false },
                            include: {
                                tier: true,
                                event: true,
                            },
                            take: 1,
                        }
                    }
                }),
                this.prisma.wallet.findUnique({
                    where: { userId },
                }),
                this.prisma.session.findMany({
                    where: {
                        event: {
                            tickets: {
                                some: { userId }
                            }
                        }
                    },
                    orderBy: { time: 'asc' },
                    take: 2,
                }),
                this.prisma.ticket.count({
                    where: { userId, scanned: false },
                }),
            ]);
            const activePass = user?.tickets[0] || null;
            return {
                success: true,
                data: {
                    user: {
                        name: user?.name,
                        email: user?.email,
                    },
                    activePass: activePass ? {
                        holderName: user?.name,
                        tierName: activePass.tier?.name || 'GENERIC',
                        accessCode: activePass.id.slice(-8).toUpperCase(),
                        eventName: activePass.event?.name,
                        qrCode: user?.qrCode || activePass.id,
                        status: activePass.scanned ? 'Used' : 'Active',
                        date: activePass.event?.startDate.toLocaleDateString(),
                        location: activePass.event?.location,
                    } : null,
                    wallet: {
                        balance: Number(wallet?.cash || 0),
                        points: Number(wallet?.points || 0),
                        vouchers: Number(wallet?.vouchers || 0),
                        credits: Number(wallet?.credits || 0),
                        thisWeekChange: 0,
                    },
                    upcomingSessions: nextSessions.map(s => ({
                        time: s.time,
                        title: s.title,
                        status: 'Registered',
                    })),
                    stats: {
                        activeTickets: activeTicketsCount,
                        pendingOrders: 0,
                        loyaltyPoints: Number(wallet?.points || 0),
                    }
                },
            };
        }
        catch (error) {
            this.logger.error(`Error getting customer summary: ${error.message}`);
            return { success: false, message: 'Failed to fetch summary' };
        }
    }
    async getFeaturedBooths() {
        try {
            const booths = await this.prisma.booth.findMany({
                take: 3,
                select: {
                    id: true,
                    name: true,
                    tagline: true,
                    logo: true,
                    category: true,
                    location: true,
                    description: true,
                }
            });
            return {
                success: true,
                data: booths.map(b => ({
                    id: b.id,
                    name: b.name,
                    description: b.description || b.tagline || 'Exhibiting top solutions.',
                    location: b.location || 'Hall A',
                    category: b.category || 'General',
                    image: b.logo || `https://images.unsplash.com/photo-15567407${Math.floor(Math.random() * 9)}-e83484fce328?q=80&w=400&auto=format&fit=crop`,
                    boothNumber: `A-${100 + Math.floor(Math.random() * 100)}`
                }))
            };
        }
        catch (error) {
            this.logger.error(`Error getting featured booths: ${error.message}`);
            return { success: false, message: 'Failed to fetch booths' };
        }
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
    async getAllBooths() {
        try {
            const booths = await this.prisma.booth.findMany({
                select: {
                    id: true,
                    name: true,
                    tagline: true,
                    logo: true,
                    category: true,
                    location: true,
                    description: true,
                }
            });
            return {
                success: true,
                data: booths.map(b => ({
                    id: b.id,
                    name: b.name,
                    description: b.description || b.tagline || 'Exhibiting top solutions.',
                    location: b.location || 'Hall A',
                    category: b.category || 'General',
                    image: b.logo || `https://images.unsplash.com/photo-15567407${Math.floor(Math.random() * 9)}-e83484fce328?q=80&w=400&auto=format&fit=crop`,
                    boothNumber: `A-${100 + Math.floor(Math.random() * 100)}`,
                    isLive: true
                }))
            };
        }
        catch (error) {
            this.logger.error(`Error getting all booths: ${error.message}`);
            return { success: false, message: 'Failed to fetch booths' };
        }
    }
    async getOrders(userId) {
        try {
            const orders = await this.prisma.order.findMany({
                where: { userId },
                include: {
                    booth: {
                        select: {
                            id: true,
                            name: true,
                            category: true,
                        }
                    },
                    items: {
                        include: {
                            product: {
                                select: {
                                    name: true,
                                    price: true,
                                    image: true,
                                }
                            }
                        }
                    }
                },
                orderBy: { createdAt: 'desc' },
            });
            return { success: true, data: orders };
        }
        catch (error) {
            this.logger.error(`Error getting customer orders: ${error.message}`);
            return { success: false, message: 'Failed to fetch orders' };
        }
    }
    async getBoothById(boothId) {
        try {
            const booth = await this.prisma.booth.findUnique({
                where: { id: boothId },
                include: {
                    products: true,
                    demos: {
                        orderBy: { startTime: 'asc' }
                    }
                }
            });
            if (!booth) {
                return { success: false, message: 'Booth not found' };
            }
            return {
                success: true,
                data: {
                    id: booth.id,
                    name: booth.name,
                    tagline: booth.tagline,
                    location: booth.location || 'Exhibition Hall',
                    description: booth.description,
                    banner: booth.banner || 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
                    logo: booth.logo,
                    manager: booth.contactName || 'Booth Manager',
                    email: booth.publicEmail || booth.email,
                    live: true,
                    products: booth.products.map(p => ({
                        id: p.id,
                        name: p.name,
                        price: Number(p.price).toFixed(2),
                        image: p.image || 'https://images.unsplash.com/photo-1558223123-6447849e771c?q=80&w=300&auto=format&fit=crop',
                        category: p.category
                    })),
                    schedule: booth.demos.map(d => ({
                        id: d.id,
                        time: d.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                        event: d.title,
                        description: d.description
                    }))
                }
            };
        }
        catch (error) {
            this.logger.error(`Error getting booth by id: ${error.message}`);
            return { success: false, message: 'Failed to fetch booth details' };
        }
    }
    async getTickets(userId) {
        try {
            const tickets = await this.prisma.ticket.findMany({
                where: { userId },
                include: {
                    event: {
                        select: {
                            id: true,
                            name: true,
                            startDate: true,
                            endDate: true,
                            location: true,
                            type: true,
                            organizer: true,
                            fullImage: true,
                        }
                    },
                    tier: {
                        select: {
                            name: true,
                            price: true,
                            features: true,
                        }
                    }
                },
                orderBy: { createdAt: 'desc' },
            });
            return {
                success: true,
                data: tickets.map(t => ({
                    id: t.id,
                    event: t.event?.name,
                    type: t.tier?.name,
                    date: `${t.event?.startDate.toLocaleDateString()} - ${t.event?.endDate.toLocaleDateString()}`,
                    location: t.event?.location,
                    status: t.scanned ? 'Used' : 'Active',
                    bundle: t.tier?.features || [],
                    qrCode: t.id.slice(-8).toUpperCase(),
                }))
            };
        }
        catch (error) {
            this.logger.error(`Error getting customer tickets: ${error.message}`);
            return { success: false, message: 'Failed to fetch tickets' };
        }
    }
    async getWallet(userId) {
        try {
            const wallet = await this.prisma.wallet.findUnique({
                where: { userId },
                include: {
                    transactions: {
                        orderBy: { createdAt: 'desc' },
                        take: 50,
                    }
                }
            });
            if (!wallet) {
                return { success: false, message: 'Wallet not found' };
            }
            return {
                success: true,
                data: {
                    points: Number(wallet.points),
                    cash: Number(wallet.cash),
                    vouchers: Number(wallet.vouchers),
                    credits: Number(wallet.credits),
                    transactions: wallet.transactions.map(tx => ({
                        date: tx.createdAt.toLocaleDateString(),
                        desc: tx.description || tx.type,
                        status: tx.status,
                        amount: `${Number(tx.amount) >= 0 ? '+' : ''}£${Math.abs(Number(tx.amount)).toFixed(2)}`,
                        isCredit: Number(tx.amount) >= 0,
                        ref: tx.id.slice(-8).toUpperCase()
                    })),
                }
            };
        }
        catch (error) {
            this.logger.error(`Error getting customer wallet: ${error.message}`);
            return { success: false, message: 'Failed to fetch wallet details' };
        }
    }
    async getRewards() {
        try {
            const rewardCount = await this.prisma.reward.count();
            if (rewardCount === 0) {
                await this.prisma.reward.createMany({
                    data: [
                        { title: "£10 Discount Voucher", cost: 500, type: "VOUCHER" },
                        { title: "VIP Lounge Access", cost: 1200, type: "UPGRADE" },
                        { title: "£50 Cashback Credit", cost: 2500, type: "CASHBACK" },
                    ]
                });
                await this.prisma.rewardWayToEarn.createMany({
                    data: [
                        { action: "Attend an Event", points: "+50 pts" },
                        { action: "Submit Feedback", points: "+20 pts" },
                        { action: "Refer a Friend", points: "+100 pts" },
                        { action: "Complete Profile", points: "+30 pts" },
                    ]
                });
                await this.prisma.rewardTier.createMany({
                    data: [
                        { name: "Silver", points: 0 },
                        { name: "Gold", points: 1000 },
                        { name: "Platinum", points: 5000 },
                    ]
                });
            }
            const [availableRewards, waysToEarn, tiers] = await Promise.all([
                this.prisma.reward.findMany({ where: { active: true }, orderBy: { cost: 'asc' } }),
                this.prisma.rewardWayToEarn.findMany({ where: { active: true } }),
                this.prisma.rewardTier.findMany({ where: { active: true }, orderBy: { points: 'asc' } }),
            ]);
            return {
                success: true,
                data: {
                    availableRewards,
                    waysToEarn,
                    tiers
                }
            };
        }
        catch (error) {
            this.logger.error(`Error getting rewards: ${error.message}`);
            return { success: false, message: 'Failed to fetch rewards' };
        }
    }
    async redeemReward(userId, rewardId) {
        try {
            const reward = await this.prisma.reward.findUnique({ where: { id: rewardId } });
            if (!reward) {
                return { success: false, message: 'Reward not found' };
            }
            const wallet = await this.prisma.wallet.findUnique({ where: { userId } });
            if (!wallet || Number(wallet.points) < reward.cost) {
                return { success: false, message: 'Insufficient points' };
            }
            let cashToAdd = 0;
            let vouchersToAdd = 0;
            let creditsToAdd = 0;
            if (reward.type === 'CASHBACK') {
                cashToAdd = Math.floor(reward.cost / 50);
            }
            else if (reward.type === 'VOUCHER') {
                vouchersToAdd = 10;
            }
            else if (reward.type === 'UPGRADE') {
                creditsToAdd = 1;
            }
            await this.prisma.wallet.update({
                where: { userId },
                data: {
                    points: { decrement: reward.cost },
                    cash: { increment: cashToAdd },
                    vouchers: { increment: vouchersToAdd },
                    credits: { increment: creditsToAdd },
                    transactions: {
                        create: {
                            amount: -reward.cost,
                            type: 'REWARD_REDEMPTION',
                            description: `Redeemed: ${reward.title}`,
                            status: 'COMPLETED'
                        }
                    }
                }
            });
            return { success: true, message: `Successfully redeemed ${reward.title}` };
        }
        catch (error) {
            this.logger.error(`Error redeeming reward: ${error.message}`);
            return { success: false, message: 'Failed to process redemption' };
        }
    }
    async getAppointments(userId) {
        try {
            const appointments = await this.prisma.appointment.findMany({
                where: { userId },
                include: {
                    booth: {
                        select: {
                            id: true,
                            name: true,
                            location: true,
                        }
                    }
                },
                orderBy: { startTime: 'asc' },
            });
            return { success: true, data: appointments };
        }
        catch (error) {
            this.logger.error(`Error getting customer appointments: ${error.message}`);
            return { success: false, message: 'Failed to fetch appointments' };
        }
    }
    async getProfile(userId) {
        try {
            const user = await this.prisma.user.findUnique({
                where: { id: userId },
                select: {
                    id: true,
                    name: true,
                    email: true,
                    role: true,
                    qrCode: true,
                    createdAt: true,
                    referredBy: {
                        select: {
                            name: true,
                            email: true,
                        }
                    }
                }
            });
            if (!user) {
                return { success: false, message: 'User not found' };
            }
            return { success: true, data: user };
        }
        catch (error) {
            this.logger.error(`Error getting customer profile: ${error.message}`);
            return { success: false, message: 'Failed to fetch profile' };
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
};
exports.CustomerService = CustomerService;
exports.CustomerService = CustomerService = CustomerService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CustomerService);
//# sourceMappingURL=customer.service.js.map