import { Controller, Get, Post, Param, UseGuards, Body } from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../../auth/jwt-auth.guard';
import { GetUser } from '../../auth/get-user.decorator';

@Controller('admin')
export class AdminController {
    constructor(private readonly adminService: AdminService) { }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    async getProfile(@GetUser('userId') userId: string) {
        return this.adminService.getProfile(userId);
    }

    @Get('approvals/pending')
    async getPendingApprovals() {
        return this.adminService.getPendingApprovals();
    }

    @Post('approvals/:id/approve')
    async approveItem(@Param('id') id: string) {
        return this.adminService.approveItem(id);
    }

    @Post('approvals/:id/reject')
    async rejectItem(@Param('id') id: string) {
        return this.adminService.rejectItem(id);
    }

    @Get('businesses')
    async getAllBusinesses() {
        return this.adminService.getAllBusinesses();
    }

    @Get('users')
    async getAllUsers() {
        return this.adminService.getAllUsers();
    }

    @Get('revenue/stats')
    async getRevenueStats() {
        return this.adminService.getRevenueStats();
    }

    @Get('passes')
    async getPassPlans() {
        return this.adminService.getPassPlans();
    }

    @Get('health')
    async getSystemHealth() {
        return this.adminService.getSystemHealth();
    }

    @Get('news')
    async getNews() {
        return this.adminService.getNews();
    }

    @Get('ticker')
    async getTickerItems() {
        return this.adminService.getTickerItems();
    }

    @Get('configuration')
    async getConfiguration() {
        return this.adminService.getConfiguration();
    }

    @Get('audit-logs')
    async getAuditLogs() {
        return this.adminService.getAuditLogs();
    }

    @Get('reports')
    async getReports() {
        return this.adminService.getReports();
    }

    @Get('disputes')
    async getDisputes() {
        return this.adminService.getDisputes();
    }

    @Get('governance')
    async getGovernance() {
        return this.adminService.getGovernance();
    }

    @Post('governance')
    async updateGovernance(@Body() data: any) {
        return this.adminService.updateGovernance(data);
    }

    @Post('governance/templates')
    async createGovernanceTemplate(@Body() data: any) {
        return this.adminService.createGovernanceTemplate(data);
    }

    @Post('governance/templates/:id/delete')
    async deleteGovernanceTemplate(@Param('id') id: string) {
        return this.adminService.deleteGovernanceTemplate(id);
    }
}
