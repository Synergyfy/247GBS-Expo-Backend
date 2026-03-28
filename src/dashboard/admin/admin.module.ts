import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { PrismaModule } from '../../prisma/prisma.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { GovernanceModule } from './governance/governance.module';
import { ApprovalsModule } from './approvals/approvals.module';
import { VisitorsModule } from './visitors/visitors.module';
import { RevenueModule } from './revenue/revenue.module';
import { RiskModule } from './risk/risk.module';
import { ComplianceModule } from './compliance/compliance.module';

@Module({
    imports: [PrismaModule, DashboardModule, GovernanceModule, ApprovalsModule, VisitorsModule, RevenueModule, RiskModule, ComplianceModule],
    controllers: [AdminController],
    providers: [AdminService],
    exports: [AdminService],
})
export class AdminModule { }
