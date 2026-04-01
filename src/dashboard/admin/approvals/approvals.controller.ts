import { Controller, Get, Post, Param } from '@nestjs/common';
import { ApprovalsService } from './approvals.service';

@Controller('admin/approvals')
export class ApprovalsController {
    constructor(private readonly approvalsService: ApprovalsService) { }

    @Get('pending')
    async getPendingApprovals() {
        return this.approvalsService.getPendingApprovals();
    }

    @Post('event/:id/approve')
    async approveEvent(@Param('id') id: string) {
        return this.approvalsService.approveEvent(id);
    }

    @Post('event/:id/reject')
    async rejectEvent(@Param('id') id: string) {
        return this.approvalsService.rejectEvent(id);
    }

    @Post('finance-ticket/:id/approve')
    async approveFinanceTicket(@Param('id') id: string) {
        return this.approvalsService.approveFinanceTicket(id);
    }

    @Post('finance-ticket/:id/reject')
    async rejectFinanceTicket(@Param('id') id: string) {
        return this.approvalsService.rejectFinanceTicket(id);
    }
}
