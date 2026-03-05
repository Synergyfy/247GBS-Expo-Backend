import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { PrismaModule } from '../../prisma/prisma.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { GovernanceModule } from './governance/governance.module';
import { ApprovalsModule } from './approvals/approvals.module';

@Module({
    imports: [PrismaModule, DashboardModule, GovernanceModule, ApprovalsModule],
    controllers: [AdminController],
    providers: [AdminService],
    exports: [AdminService],
})
export class AdminModule { }
