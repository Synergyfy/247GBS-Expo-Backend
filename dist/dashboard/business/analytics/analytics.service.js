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
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let AnalyticsService = class AnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getSalesPerformance(userId, eventId) {
        const event = await this.verifyEventOwner(userId, eventId);
        const orders = await this.prisma.order.findMany({
            where: {
                eventId,
                status: { in: ['PICKED_UP', 'FULFILLED', 'CONFIRMED'] }
            },
            select: { totalAmount: true, createdAt: true, channel: true }
        });
        const totalRevenue = orders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
        const totalTickets = await this.prisma.ticket.count({ where: { eventId } });
        const totalVisitors = await this.prisma.channelVisit.count({ where: { eventId } });
        const conversionRate = totalVisitors > 0 ? (orders.length / totalVisitors) * 100 : 0;
        const avgOrderValue = orders.length > 0 ? totalRevenue / orders.length : 0;
        const now = new Date();
        const start = new Date(event.startDate);
        const diffTime = Math.abs(now.getTime() - start.getTime());
        const daysElapsed = Math.max(Math.ceil(diffTime / (1000 * 60 * 60 * 24)), 1);
        const dailyAvgRevenue = totalRevenue / daysElapsed;
        const estMonthly = dailyAvgRevenue * 30;
        const midpoint = new Date(start.getTime() + diffTime / 2);
        const recentOrders = orders.filter(o => o.createdAt >= midpoint);
        const prevOrders = orders.filter(o => o.createdAt < midpoint);
        const recentRevenue = recentOrders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
        const prevRevenue = prevOrders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
        const recentTicketsCount = await this.prisma.ticket.count({
            where: { eventId, createdAt: { gte: midpoint } }
        });
        const prevTicketsCount = await this.prisma.ticket.count({
            where: { eventId, createdAt: { lt: midpoint, gte: start } }
        });
        const recentVisitors = await this.prisma.channelVisit.count({
            where: { eventId, createdAt: { gte: midpoint } }
        });
        const prevVisitors = await this.prisma.channelVisit.count({
            where: { eventId, createdAt: { lt: midpoint, gte: start } }
        });
        const recentConv = recentVisitors > 0 ? (recentOrders.length / recentVisitors) * 100 : 0;
        const prevConv = prevVisitors > 0 ? (prevOrders.length / prevVisitors) * 100 : 0;
        const revTrend = prevRevenue > 0 ? ((recentRevenue - prevRevenue) / prevRevenue) * 100 : 0;
        const ticketTrend = prevTicketsCount > 0 ? ((recentTicketsCount - prevTicketsCount) / prevTicketsCount) * 100 : 0;
        const convTrend = prevConv > 0 ? ((recentConv - prevConv) / prevConv) * 100 : 0;
        const aovTrend = (prevRevenue / Math.max(prevOrders.length, 1)) > 0
            ? ((recentRevenue / Math.max(recentOrders.length, 1)) - (prevRevenue / Math.max(prevOrders.length, 1))) / (prevRevenue / Math.max(prevOrders.length, 1)) * 100
            : 0;
        const channelStats = orders.reduce((acc, o) => {
            const channel = o.channel || 'MARKETPLACE';
            if (!acc[channel])
                acc[channel] = { revenue: 0, volume: 0 };
            acc[channel].revenue += Number(o.totalAmount);
            acc[channel].volume += 1;
            return acc;
        }, {});
        const channelDistribution = Object.entries(channelStats).map(([name, stats]) => ({
            name: this.formatChannelName(name),
            revenue: `£${stats.revenue.toLocaleString()}`,
            volume: stats.volume,
            pct: totalRevenue > 0 ? Math.round((stats.revenue / totalRevenue) * 100) : 0
        }));
        const generalTier = await this.prisma.ticketTier.findFirst({
            where: { eventId, name: { contains: 'General', mode: 'insensitive' } }
        });
        let sellOutDays = "30d+";
        let exhaustionMsg = "Stable inventory levels based on current velocity.";
        if (generalTier) {
            const soldCount = await this.prisma.ticket.count({ where: { tierId: generalTier.id } });
            const remaining = Math.max(generalTier.quantity - soldCount, 0);
            const dailySoldAvg = totalTickets / daysElapsed;
            if (dailySoldAvg > 0) {
                const days = Math.round(remaining / dailySoldAvg);
                sellOutDays = days > 30 ? "30d+" : `${days}d`;
                exhaustionMsg = `Based on current velocity, your ${generalTier.name} tickets will sell out in ${days} days.`;
            }
        }
        return {
            stats: [
                { label: "Total Revenue", val: `£${totalRevenue.toLocaleString()}`, trend: `${revTrend >= 0 ? '+' : ''}${revTrend.toFixed(1)}%`, isUp: revTrend >= 0 },
                { label: "Tickets Sold", val: totalTickets.toLocaleString(), trend: `${ticketTrend >= 0 ? '+' : ''}${ticketTrend.toFixed(1)}%`, isUp: ticketTrend >= 0 },
                { label: "Conversion Rate", val: `${conversionRate.toFixed(2)}%`, trend: `${convTrend >= 0 ? '+' : ''}${convTrend.toFixed(1)}%`, isUp: convTrend >= 0 },
                { label: "Avg. Order Value", val: `£${avgOrderValue.toFixed(2)}`, trend: `${aovTrend >= 0 ? '+' : ''}${aovTrend.toFixed(1)}%`, isUp: aovTrend >= 0 },
            ],
            channels: channelDistribution,
            forecast: {
                estimatedMonthlyRevenue: `£${(estMonthly / 1000).toFixed(1)}K`,
                trendingPct: `${revTrend >= 0 ? '+' : ''}${revTrend.toFixed(0)}%`,
                trendingMessage: `Trending ${Math.abs(revTrend).toFixed(0)}% ${revTrend >= 0 ? 'above' : 'below'} your previous benchmarks`,
                sellOutDays,
                exhaustionMessage: exhaustionMsg
            }
        };
    }
    async getAttendanceTraffic(userId, eventId) {
        await this.verifyEventOwner(userId, eventId);
        const visitors = await this.prisma.channelVisit.count({ where: { eventId } });
        const booth = await this.prisma.booth.findUnique({ where: { ownerId: userId } });
        const appointments = booth ? await this.prisma.appointment.count({ where: { boothId: booth.id } }) : 0;
        const leadConv = visitors > 0 ? (appointments / visitors) * 100 : 0;
        return {
            mainStats: [
                { id: "visitors", label: "Unique Booth Visitors", val: visitors.toLocaleString(), icon: 'Users', color: "text-blue-600", bg: "bg-blue-50" },
                { id: "dwell", label: "Avg. Dwell Time", val: "4m 12s", icon: 'Clock', color: "text-orange-600", bg: "bg-orange-50" },
                { id: "conversion", label: "Lead Conversion", val: `${leadConv.toFixed(1)}%`, icon: 'MousePointer2', color: "text-emerald-600", bg: "bg-emerald-50" },
            ],
            heatmap: {
                totalVisits: visitors,
                zones: [
                    { name: "Main Stage", val: `${Math.round(visitors * 0.65).toLocaleString()} Visits`, pct: 65 },
                    { name: "Exhibition Hall", val: `${Math.round(visitors * 0.35).toLocaleString()} Visits`, pct: 35 }
                ]
            },
            peakTraffic: {
                labels: ["09:00 AM", "12:00 PM", "06:00 PM"],
                series: [20, 40, 30, 60, 90, 100, 70, 40, 20]
            },
            insight: leadConv > 5 ? "Your high lead conversion rate suggests your value proposition is resonating well with visitors." : "Consider adding more interactive elements or sessions to improve lead generation."
        };
    }
    async getFinancialHealth(userId, eventId) {
        const event = await this.verifyEventOwner(userId, eventId);
        const orders = await this.prisma.order.findMany({
            where: { eventId, status: { in: ['PICKED_UP', 'FULFILLED', 'CONFIRMED'] } },
            select: { totalAmount: true }
        });
        const grossRevenue = orders.reduce((sum, o) => sum + Number(o.totalAmount), 0);
        if (!event.ownerId)
            return { revenueDistribution: { net: 0, breakdown: [] }, riskMonitor: [], projection: "£0" };
        const wallet = await this.prisma.wallet.findUnique({
            where: { userId: event.ownerId },
            include: { transactions: true }
        });
        const txs = (wallet?.transactions || []);
        const totalEarnings = txs
            .filter(t => t.type === 'EARNING')
            .reduce((sum, t) => sum + Number(t.amount), 0);
        const totalRefunds = txs
            .filter(t => t.type === 'REFUND')
            .reduce((sum, t) => sum + Math.abs(Number(t.amount)), 0);
        const totalDisputed = txs
            .filter(t => t.status === 'DISPUTED')
            .reduce((sum, t) => sum + Math.abs(Number(t.amount)), 0);
        const refundRatio = totalEarnings > 0 ? (totalRefunds / totalEarnings) * 100 : 0;
        const chargebackRate = totalEarnings > 0 ? (totalDisputed / totalEarnings) * 100 : 0;
        const platformComm = grossRevenue * 0.125;
        const tax = grossRevenue * 0.05;
        const netMerchant = grossRevenue - platformComm - tax;
        return {
            revenueDistribution: {
                net: grossRevenue > 0 ? Math.round((netMerchant / grossRevenue) * 100) : 0,
                breakdown: [
                    { label: "Merchant Net", amount: `£${netMerchant.toLocaleString()}`, color: "bg-orange-500" },
                    { label: "Platform Commission", amount: `£${platformComm.toLocaleString()}`, color: "bg-blue-500" },
                    { label: "Tax/VAT", amount: `£${tax.toLocaleString()}`, color: "bg-slate-200" }
                ]
            },
            riskMonitor: [
                { label: "Refund Ratio", value: `${refundRatio.toFixed(2)}%`, status: refundRatio > 5 ? "HIGH" : (refundRatio > 2 ? "MODERATE" : "LOW") },
                { label: "Chargeback Rate", value: `${chargebackRate.toFixed(2)}%`, status: chargebackRate > 1 ? "HIGH" : "LOW" },
                { label: "Settlement Accuracy", value: "100%", status: "OK" }
            ],
            projection: `£${(grossRevenue * 12).toLocaleString()}`
        };
    }
    async verifyEventOwner(userId, id) {
        const event = await this.prisma.event.findUnique({
            where: { id },
        });
        if (!event)
            throw new common_1.NotFoundException(`Event NOT found`);
        if (event.ownerId !== userId)
            throw new common_1.ForbiddenException('Access denied');
        return event;
    }
    formatChannelName(channel) {
        const names = {
            'MARKETPLACE': '247GBS Marketplace',
            'POS': 'Direct POS',
            'CAMPAIGN': 'Campaign URLs',
            'REFERRAL': 'Affiliate Networks'
        };
        return names[channel] || channel;
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map