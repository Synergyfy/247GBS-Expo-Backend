"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GovernanceController = void 0;
const common_1 = require("@nestjs/common");
const governance_service_1 = require("./governance.service");
let GovernanceController = class GovernanceController {
    governanceService;
    constructor(governanceService) {
        this.governanceService = governanceService;
    }
    async getSystemAlerts() {
        return this.governanceService.getSystemAlerts();
    }
    async getBlockedIPs() {
        return this.governanceService.getBlockedIPs();
    }
    async blockIP(data) {
        return this.governanceService.blockIP(data.ip, data.reason, data.boothId);
    }
    async unblockIP(id) {
        return this.governanceService.unblockIP(id);
    }
    async getFinanceTickets() {
        return this.governanceService.getFinanceTickets();
    }
    async updateFinanceTicketStatus(id, status) {
        return this.governanceService.updateFinanceTicketStatus(id, status);
    }
    async getUsers() {
        return this.governanceService.getUsers();
    }
    async updateUserRole(id, role) {
        return this.governanceService.updateUserRole(id, role);
    }
};
exports.GovernanceController = GovernanceController;
__decorate([
    (0, common_1.Get)('alerts'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GovernanceController.prototype, "getSystemAlerts", null);
__decorate([
    (0, common_1.Get)('blocked-ips'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GovernanceController.prototype, "getBlockedIPs", null);
__decorate([
    (0, common_1.Post)('blocked-ips'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GovernanceController.prototype, "blockIP", null);
__decorate([
    (0, common_1.Delete)('blocked-ips/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], GovernanceController.prototype, "unblockIP", null);
__decorate([
    (0, common_1.Get)('finance-tickets'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GovernanceController.prototype, "getFinanceTickets", null);
__decorate([
    (0, common_1.Patch)('finance-tickets/:id/status'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], GovernanceController.prototype, "updateFinanceTicketStatus", null);
__decorate([
    (0, common_1.Get)('users'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], GovernanceController.prototype, "getUsers", null);
__decorate([
    (0, common_1.Patch)('users/:id/role'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('role')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], GovernanceController.prototype, "updateUserRole", null);
exports.GovernanceController = GovernanceController = __decorate([
    (0, common_1.Controller)('admin/governance'),
    __metadata("design:paramtypes", [governance_service_1.GovernanceService])
], GovernanceController);
//# sourceMappingURL=governance.controller.js.map