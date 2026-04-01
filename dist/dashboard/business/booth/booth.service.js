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
exports.BoothService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let BoothService = class BoothService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async setupBooth(ownerId, data) {
        const existingBooth = await this.prisma.booth.findUnique({
            where: { ownerId },
        });
        if (existingBooth) {
            throw new common_1.ConflictException('User already has a booth');
        }
        return this.prisma.booth.create({
            data: {
                ...data,
                ownerId,
            },
        });
    }
    async updateBooth(ownerId, data) {
        const booth = await this.prisma.booth.findUnique({
            where: { ownerId },
        });
        if (!booth) {
            throw new common_1.NotFoundException('Booth not found');
        }
        return this.prisma.booth.update({
            where: { ownerId },
            data,
        });
    }
    async getMyBooth(ownerId) {
        const booth = await this.prisma.booth.findUnique({
            where: { ownerId },
            include: {
                products: true,
            },
        });
        if (!booth) {
            throw new common_1.NotFoundException('Booth not found');
        }
        return booth;
    }
    async getBoothById(id) {
        const booth = await this.prisma.booth.findUnique({
            where: { id },
            include: {
                products: true,
            },
        });
        if (!booth) {
            throw new common_1.NotFoundException('Booth not found');
        }
        return booth;
    }
    async getAllBooths() {
        return this.prisma.booth.findMany({
            include: {
                owner: {
                    select: {
                        name: true,
                        email: true,
                    },
                },
            },
        });
    }
    async getDashboardStats(userId) {
        const booth = await this.prisma.booth.findUnique({
            where: { ownerId: userId },
            include: { products: true },
        });
        if (!booth) {
            return {
                stats: [
                    { label: "Total Views", val: "0", trend: "+0%", isUp: true },
                    { label: "Active Leads", val: "0", trend: "+0%", isUp: true },
                    { label: "Product Sales", val: "£0", trend: "+0%", isUp: true },
                    { label: "Avg. Duration", val: "0m 0s", trend: "+0%", isUp: true }
                ],
                completion: {
                    percentage: 0,
                    tasks: [
                        { label: "Upload Business Logo & Banner", completed: false },
                        { label: "Add at least 3 products", completed: false },
                        { label: "Configure Business Description", completed: false },
                        { label: "Set Business Location", completed: false }
                    ]
                },
                schedule: [
                    { time: "-", title: "No upcoming sessions", status: "Available" }
                ]
            };
        }
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);
        const [orders, totalVisitors, visitorsCurrent, visitorsPrev, appointments, upcomingAppointments, upcomingSessions] = await Promise.all([
            this.prisma.order.findMany({ where: { boothId: booth.id, status: { in: ['PICKED_UP', 'FULFILLED', 'CONFIRMED'] } } }),
            this.prisma.channelVisit.count({ where: { eventId: { not: '' } } }),
            this.prisma.channelVisit.count({ where: { eventId: { not: '' }, createdAt: { gte: thirtyDaysAgo } } }),
            this.prisma.channelVisit.count({ where: { eventId: { not: '' }, createdAt: { gte: sixtyDaysAgo, lt: thirtyDaysAgo } } }),
            this.prisma.appointment.findMany({ where: { boothId: booth.id } }),
            this.prisma.appointment.findMany({
                where: { boothId: booth.id, startTime: { gte: now } },
                orderBy: { startTime: 'asc' },
                take: 5,
                include: { user: { select: { name: true } } }
            }),
            this.prisma.session.findMany({
                where: { event: { ownerId: userId } },
                take: 5,
                orderBy: { createdAt: 'desc' }
            }),
        ]);
        const totalRevenue = orders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
        const revenueCurrent = orders.filter(o => o.createdAt >= thirtyDaysAgo).reduce((sum, o) => sum + Number(o.totalAmount), 0);
        const revenuePrev = orders.filter(o => o.createdAt >= sixtyDaysAgo && o.createdAt < thirtyDaysAgo).reduce((sum, o) => sum + Number(o.totalAmount), 0);
        const revenueTrendDiff = revenuePrev === 0 ? (revenueCurrent > 0 ? 100 : 0) : Math.round(((revenueCurrent - revenuePrev) / revenuePrev) * 100);
        const leadsCurrent = appointments.filter(a => a.createdAt >= thirtyDaysAgo).length;
        const leadsPrev = appointments.filter(a => a.createdAt >= sixtyDaysAgo && a.createdAt < thirtyDaysAgo).length;
        const leadsTrendDiff = leadsPrev === 0 ? (leadsCurrent > 0 ? 100 : 0) : Math.round(((leadsCurrent - leadsPrev) / leadsPrev) * 100);
        const visitorsTrendDiff = visitorsPrev === 0 ? (visitorsCurrent > 0 ? 100 : 0) : Math.round(((visitorsCurrent - visitorsPrev) / visitorsPrev) * 100);
        const completionTasks = [
            { id: 'logo', completed: !!booth.logo },
            { id: 'banner', completed: !!booth.banner },
            { id: 'description', completed: !!booth.description },
            { id: 'products', completed: booth.products.length >= 3 },
            { id: 'location', completed: !!booth.location },
        ];
        const completedCount = completionTasks.filter(t => t.completed).length;
        const completionPct = Math.round((completedCount / completionTasks.length) * 100);
        const sessionsFormatted = upcomingSessions.map(session => ({
            time: session.time,
            title: session.title,
            status: "Scheduled"
        }));
        const appointmentsFormatted = upcomingAppointments.map(app => ({
            time: new Date(app.startTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            title: `Meeting with ${app.user?.name || 'Lead'}`,
            status: app.status === 'PENDING' ? 'Coming Soon' : (app.status === 'ACCEPTED' ? 'Scheduled' : app.status.charAt(0) + app.status.slice(1).toLowerCase())
        }));
        const combinedSchedule = [...sessionsFormatted, ...appointmentsFormatted].slice(0, 5);
        const schedule = combinedSchedule.length > 0
            ? combinedSchedule
            : [
                { time: "-", title: "No upcoming sessions or meetings", status: "Available" }
            ];
        return {
            stats: [
                { label: "Total Views", val: totalVisitors > 0 ? `${(totalVisitors / 1000).toFixed(1)}K` : "0", trend: `${visitorsTrendDiff >= 0 ? '+' : ''}${visitorsTrendDiff}%`, isUp: visitorsTrendDiff >= 0 },
                { label: "Active Leads", val: appointments.length.toString(), trend: `${leadsTrendDiff >= 0 ? '+' : ''}${leadsTrendDiff}%`, isUp: leadsTrendDiff >= 0 },
                { label: "Product Sales", val: `£${totalRevenue.toLocaleString()}`, trend: `${revenueTrendDiff >= 0 ? '+' : ''}${revenueTrendDiff}%`, isUp: revenueTrendDiff >= 0 },
                { label: "Avg. Duration", val: "4m 12s", trend: "+2%", isUp: true }
            ],
            completion: {
                percentage: completionPct,
                tasks: [
                    { label: "Upload Business Logo & Banner", completed: !!booth.logo && !!booth.banner },
                    { label: "Add at least 3 products", completed: booth.products.length >= 3 },
                    { label: "Configure Business Description", completed: !!booth.description },
                    { label: "Set Business Location", completed: !!booth.location }
                ]
            },
            schedule
        };
    }
};
exports.BoothService = BoothService;
exports.BoothService = BoothService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BoothService);
//# sourceMappingURL=booth.service.js.map