import { Controller, Get, Query } from '@nestjs/common';
import { VisitorsService } from './visitors.service';

@Controller('admin/visitors')
export class VisitorsController {
    constructor(private readonly visitorsService: VisitorsService) {}

    @Get()
    async getVisitors() {
        return this.visitorsService.getVisitors();
    }

    @Get('all')
    async getAllVisitors(
        @Query('page') page: string,
        @Query('limit') limit: string
    ) {
        return this.visitorsService.getAllVisitors(+page || 1, +limit || 50);
    }
}
