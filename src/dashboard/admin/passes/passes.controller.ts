import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { PassesService } from './passes.service';
import { CreatePassDto, UpdatePassDto } from './dto/create-pass.dto';
import { JwtAuthGuard } from '../../../auth/jwt-auth.guard';

@Controller('admin')
export class PassesController {
    constructor(private readonly passesService: PassesService) { }

    @Get('passes')
    @UseGuards(JwtAuthGuard)
    async findAll() {
        return this.passesService.findAll();
    }

    @Get('passes/:id')
    @UseGuards(JwtAuthGuard)
    async findOne(@Param('id') id: string) {
        return this.passesService.findOne(id);
    }

    @Post('passes')
    @UseGuards(JwtAuthGuard)
    async create(@Body() dto: CreatePassDto) {
        return this.passesService.create(dto);
    }

    @Put('passes/:id')
    @UseGuards(JwtAuthGuard)
    async update(@Param('id') id: string, @Body() dto: UpdatePassDto) {
        return this.passesService.update(id, dto);
    }

    @Delete('passes/:id')
    @UseGuards(JwtAuthGuard)
    async remove(@Param('id') id: string) {
        return this.passesService.remove(id);
    }
}
