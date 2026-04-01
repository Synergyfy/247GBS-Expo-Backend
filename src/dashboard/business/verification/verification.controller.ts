import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { VerificationService } from './verification.service';
import { JwtAuthGuard } from '../../../auth/jwt-auth.guard';
import { GetUser } from '../../../auth/get-user.decorator';

@Controller('business/verification')
@UseGuards(JwtAuthGuard)
export class VerificationController {
  constructor(private readonly verificationService: VerificationService) {}

  @Post('verify')
  async verify(
    @GetUser('userId') userId: string,
    @Body('eventId') eventId: string,
    @Body('ticketCode') ticketCode: string
  ) {
    return this.verificationService.verifyTicket(userId, eventId, ticketCode);
  }

  @Get('stats')
  async getStats(
    @GetUser('userId') userId: string,
    @Query('eventId') eventId: string
  ) {
    return this.verificationService.getStats(userId, eventId);
  }
}
