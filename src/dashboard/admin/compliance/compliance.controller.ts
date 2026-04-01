import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ComplianceService } from './compliance.service';
import { JwtAuthGuard } from '../../../auth/jwt-auth.guard';
import { RolesGuard } from '../../../auth/roles.guard';
import { Roles } from '../../../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('admin/compliance')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class ComplianceController {
    constructor(private readonly complianceService: ComplianceService) { }

    @Get('stats')
    async getComplianceStats() {
        return this.complianceService.getComplianceStats();
    }

    @Get('kyc')
    async getKYCQueue() {
        return this.complianceService.getKYCQueue();
    }

    @Get('config')
    async getComplianceConfig() {
        return this.complianceService.getComplianceConfig();
    }

    @Post('config')
    async updateComplianceConfig(@Body() data: any) {
        return this.complianceService.updateComplianceConfig(data);
    }

    @Get('requests')
    async getDataRequests() {
        return this.complianceService.getDataRequests();
    }

    @Get('consent')
    async getConsentLogs() {
        return this.complianceService.getConsentLogs();
    }
}
