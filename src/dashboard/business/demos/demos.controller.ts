import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { DemosService } from './demos.service';
import { JwtAuthGuard } from '../../../auth/jwt-auth.guard';
import { GetUser } from '../../../auth/get-user.decorator';

@Controller('business/demos')
@UseGuards(JwtAuthGuard)
export class DemosController {
  constructor(private readonly demosService: DemosService) {}

  @Post()
  async create(@GetUser('userId') userId: string, @Body() data: any) {
    return this.demosService.createDemo(userId, data);
  }

  @Get()
  async findAll(@GetUser('userId') userId: string) {
    return this.demosService.getMyDemos(userId);
  }

  @Get(':id')
  async findOne(@GetUser('userId') userId: string, @Param('id') id: string) {
    return this.demosService.getDemoById(userId, id);
  }

  @Patch(':id')
  async update(@GetUser('userId') userId: string, @Param('id') id: string, @Body() data: any) {
    return this.demosService.updateDemo(userId, id, data);
  }

  @Delete(':id')
  async remove(@GetUser('userId') userId: string, @Param('id') id: string) {
    return this.demosService.deleteDemo(userId, id);
  }

  @Post(':id/start')
  async start(@GetUser('userId') userId: string, @Param('id') id: string) {
    return this.demosService.startDemo(userId, id);
  }

  @Post(':id/end')
  async end(@GetUser('userId') userId: string, @Param('id') id: string) {
    return this.demosService.endDemo(userId, id);
  }

  @Get(':id/analytics')
  async getAnalytics(@GetUser('userId') userId: string, @Param('id') id: string) {
    return this.demosService.getDemoAnalytics(userId, id);
  }
}
