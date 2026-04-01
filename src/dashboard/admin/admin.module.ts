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
import { NewsModule } from './news/news.module';
import { PassesController } from './passes/passes.controller';
import { PassesService } from './passes/passes.service';

@Module({
    imports: [PrismaModule, DashboardModule, GovernanceModule, ApprovalsModule, VisitorsModule, RevenueModule, RiskModule, ComplianceModule, NewsModule],
    controllers: [AdminController, PassesController],
    providers: [AdminService, PassesService],
    exports: [AdminService, PassesService],
})
export class AdminModule { }
