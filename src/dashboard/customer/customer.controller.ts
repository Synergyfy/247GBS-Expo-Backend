import { Controller, Get, Post, Body, UseGuards, Logger, Param } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { GetUser } from '../../auth/get-user.decorator';

@Controller('customer')
@UseGuards(JwtAuthGuard)
export class CustomerController {
    private readonly logger = new Logger(CustomerController.name);

    constructor(private readonly customerService: CustomerService) { }

    @Get('summary')
    async getSummary(@GetUser('userId') userId: string) {
        return this.customerService.getSummary(userId);
    }

    @Get('featured-booths')
    async getFeaturedBooths() {
        return this.customerService.getFeaturedBooths();
    }

    @Get('booths')
    async getAllBooths() {
        return this.customerService.getAllBooths();
    }

    @Get('booths/:id')
    async getBoothById(@Param('id') id: string) {
        return this.customerService.getBoothById(id);
    }

    @Get('events')
    async getDiscoveryEvents(@GetUser('userId') userId: string) {
        return this.customerService.getDiscoveryEvents(userId);
    }

    @Get('tickets')
    async getTickets(@GetUser('userId') userId: string) {
        return this.customerService.getTickets(userId);
    }

    @Get('orders')
    async getOrders(@GetUser('userId') userId: string) {
        return this.customerService.getOrders(userId);
    }

    @Get('wallet')
    async getWallet(@GetUser('userId') userId: string) {
        return this.customerService.getWallet(userId);
    }

    @Get('rewards')
    async getRewards() {
        return this.customerService.getRewards();
    }

    @Post('rewards/redeem')
    async redeemReward(
        @GetUser('userId') userId: string,
        @Body('rewardId') rewardId: string
    ) {
        return this.customerService.redeemReward(userId, rewardId);
    }

    @Get('appointments')
    async getAppointments(@GetUser('userId') userId: string) {
        return this.customerService.getAppointments(userId);
    }

    @Get('profile')
    async getProfile(@GetUser('userId') userId: string) {
        return this.customerService.getProfile(userId);
    }

    @Post('rate-event/:id')
    async rateEvent(
        @GetUser('userId') userId: string,
        @Param('id') eventId: string,
        @Body() feedback: { rating: number; review: string }
    ) {
        return this.customerService.rateEvent(userId, eventId, feedback.rating, feedback.review);
    }

    @Get('health')
    async getHealth() {
        return {
            success: true,
            status: 'healthy',
            service: 'CustomerDashboardService',
            timestamp: new Date().toISOString()
        };
    }
}
