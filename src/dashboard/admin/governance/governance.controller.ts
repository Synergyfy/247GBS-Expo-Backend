import { Controller, Get, Post, Delete, Patch, Param, Body } from '@nestjs/common';
import { GovernanceService } from './governance.service';

@Controller('admin/governance')
export class GovernanceController {
    constructor(private readonly governanceService: GovernanceService) { }

    @Get('alerts')
    async getSystemAlerts() {
        return this.governanceService.getSystemAlerts();
    }

    @Get('blocked-ips')
    async getBlockedIPs() {
        return this.governanceService.getBlockedIPs();
    }

    @Post('blocked-ips')
    async blockIP(@Body() data: { ip: string, reason: string, boothId: string }) {
        return this.governanceService.blockIP(data.ip, data.reason, data.boothId);
    }

    @Delete('blocked-ips/:id')
    async unblockIP(@Param('id') id: string) {
        return this.governanceService.unblockIP(id);
    }

    @Get('finance-tickets')
    async getFinanceTickets() {
        return this.governanceService.getFinanceTickets();
    }

    @Patch('finance-tickets/:id/status')
    async updateFinanceTicketStatus(@Param('id') id: string, @Body('status') status: string) {
        return this.governanceService.updateFinanceTicketStatus(id, status);
    }

    @Get('users')
    async getUsers() {
        return this.governanceService.getUsers();
    }

    @Patch('users/:id/role')
    async updateUserRole(@Param('id') id: string, @Body('role') role: 'ADMIN' | 'BUSINESS' | 'CUSTOMER') {
        return this.governanceService.updateUserRole(id, role);
    }
}
