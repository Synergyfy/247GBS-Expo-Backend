import { Controller, Get, Post, Body, Param, UseGuards, Logger } from '@nestjs/common';
import { EventsService } from './events.service';
import { JwtAuthGuard } from '../../../auth/jwt-auth.guard';
import { GetUser } from '../../../auth/get-user.decorator';

@Controller('customer/events')
@UseGuards(JwtAuthGuard)
export class EventsController {
    private readonly logger = new Logger(EventsController.name);

    constructor(private readonly eventsService: EventsService) { }

    @Get('discover')
    async getDiscoveryEvents(@GetUser('userId') userId: string) {
        return this.eventsService.getDiscoveryEvents(userId);
    }

    @Post('rate/:id')
    async rateEvent(
        @GetUser('userId') userId: string,
        @Param('id') eventId: string,
        @Body() feedback: { rating: number; review: string }
    ) {
        return this.eventsService.rateEvent(userId, eventId, feedback.rating, feedback.review);
    }

    @Get('schedule')
    async getSchedule(@Param('eventId') eventId?: string) {
        return this.eventsService.getSchedule(eventId);
    }
}
