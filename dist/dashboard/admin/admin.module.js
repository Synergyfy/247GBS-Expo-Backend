"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminModule = void 0;
const common_1 = require("@nestjs/common");
const admin_controller_1 = require("./admin.controller");
const admin_service_1 = require("./admin.service");
const prisma_module_1 = require("../../prisma/prisma.module");
const dashboard_module_1 = require("./dashboard/dashboard.module");
const governance_module_1 = require("./governance/governance.module");
const approvals_module_1 = require("./approvals/approvals.module");
const visitors_module_1 = require("./visitors/visitors.module");
const revenue_module_1 = require("./revenue/revenue.module");
const risk_module_1 = require("./risk/risk.module");
const compliance_module_1 = require("./compliance/compliance.module");
const news_module_1 = require("./news/news.module");
const passes_controller_1 = require("./passes/passes.controller");
const passes_service_1 = require("./passes/passes.service");
let AdminModule = class AdminModule {
};
exports.AdminModule = AdminModule;
exports.AdminModule = AdminModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, dashboard_module_1.DashboardModule, governance_module_1.GovernanceModule, approvals_module_1.ApprovalsModule, visitors_module_1.VisitorsModule, revenue_module_1.RevenueModule, risk_module_1.RiskModule, compliance_module_1.ComplianceModule, news_module_1.NewsModule],
        controllers: [admin_controller_1.AdminController, passes_controller_1.PassesController],
        providers: [admin_service_1.AdminService, passes_service_1.PassesService],
        exports: [admin_service_1.AdminService, passes_service_1.PassesService],
    })
], AdminModule);
//# sourceMappingURL=admin.module.js.map