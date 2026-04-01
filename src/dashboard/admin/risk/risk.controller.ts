import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { RiskService } from './risk.service';
import { JwtAuthGuard } from '../../../auth/jwt-auth.guard';
import { RolesGuard } from '../../../auth/roles.guard';
import { Roles } from '../../../auth/roles.decorator';
import { Role } from '@prisma/client';

@Controller('admin/risk')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
export class RiskController {
    constructor(private readonly riskService: RiskService) { }

    @Get('stats')
    async getRiskStats() {
        return this.riskService.getRiskStats();
    }

    @Get('anomalies')
    async getAnomalies() {
        return this.riskService.getAnomalies();
    }

    @Get('rules')
    async getDetectionRules() {
        return this.riskService.getDetectionRules();
    }

    @Get('scoring')
    async getScoringMatrix() {
        return this.riskService.getScoringMatrix();
    }

    @Get('health')
    async getModelHealth() {
        return this.riskService.getModelHealth();
    }

    @Post('config')
    async updateRiskConfig(@Body() data: any) {
        return this.riskService.updateRiskConfig(data);
    }
}
