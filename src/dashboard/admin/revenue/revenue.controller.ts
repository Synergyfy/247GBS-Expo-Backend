import { Controller, Get, UseGuards } from '@nestjs/common';
import { RevenueService } from './revenue.service';
import { JwtAuthGuard } from '../../../auth/jwt-auth.guard';
import { RolesGuard } from '../../../auth/roles.guard';
import { Roles } from '../../../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('admin/revenue')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class RevenueController {
    constructor(private readonly revenueService: RevenueService) { }

    @Get('stats')
    async getStats() {
        return this.revenueService.getRevenueStats();
    }
}
