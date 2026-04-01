import { Module } from '@nestjs/common';
import { DemosController } from './demos.controller';
import { DemosService } from './demos.service';
import { PrismaModule } from '../../../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [DemosController],
  providers: [DemosService],
})
export class DemosModule {}
