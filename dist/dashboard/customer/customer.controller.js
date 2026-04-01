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
var CustomerController_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerController = void 0;
const common_1 = require("@nestjs/common");
const customer_service_1 = require("./customer.service");
const jwt_auth_guard_1 = require("../../auth/jwt-auth.guard");
const get_user_decorator_1 = require("../../auth/get-user.decorator");
let CustomerController = CustomerController_1 = class CustomerController {
    customerService;
    logger = new common_1.Logger(CustomerController_1.name);
    constructor(customerService) {
        this.customerService = customerService;
    }
    async getSummary(userId) {
        return this.customerService.getSummary(userId);
    }
    async getFeaturedBooths() {
        return this.customerService.getFeaturedBooths();
    }
    async getAllBooths() {
        return this.customerService.getAllBooths();
    }
    async getBoothById(id) {
        return this.customerService.getBoothById(id);
    }
    async getDiscoveryEvents(userId) {
        return this.customerService.getDiscoveryEvents(userId);
    }
    async getTickets(userId) {
        return this.customerService.getTickets(userId);
    }
    async getOrders(userId) {
        return this.customerService.getOrders(userId);
    }
    async getWallet(userId) {
        return this.customerService.getWallet(userId);
    }
    async getRewards() {
        return this.customerService.getRewards();
    }
    async redeemReward(userId, rewardId) {
        return this.customerService.redeemReward(userId, rewardId);
    }
    async getAppointments(userId) {
        return this.customerService.getAppointments(userId);
    }
    async getProfile(userId) {
        return this.customerService.getProfile(userId);
    }
    async rateEvent(userId, eventId, feedback) {
        return this.customerService.rateEvent(userId, eventId, feedback.rating, feedback.review);
    }
    async getHealth() {
        return {
            success: true,
            status: 'healthy',
            service: 'CustomerDashboardService',
            timestamp: new Date().toISOString()
        };
    }
};
exports.CustomerController = CustomerController;
__decorate([
    (0, common_1.Get)('summary'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getSummary", null);
__decorate([
    (0, common_1.Get)('featured-booths'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getFeaturedBooths", null);
__decorate([
    (0, common_1.Get)('booths'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getAllBooths", null);
__decorate([
    (0, common_1.Get)('booths/:id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getBoothById", null);
__decorate([
    (0, common_1.Get)('events'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getDiscoveryEvents", null);
__decorate([
    (0, common_1.Get)('tickets'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getTickets", null);
__decorate([
    (0, common_1.Get)('orders'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getOrders", null);
__decorate([
    (0, common_1.Get)('wallet'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getWallet", null);
__decorate([
    (0, common_1.Get)('rewards'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getRewards", null);
__decorate([
    (0, common_1.Post)('rewards/redeem'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __param(1, (0, common_1.Body)('rewardId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "redeemReward", null);
__decorate([
    (0, common_1.Get)('appointments'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getAppointments", null);
__decorate([
    (0, common_1.Get)('profile'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getProfile", null);
__decorate([
    (0, common_1.Post)('rate-event/:id'),
    __param(0, (0, get_user_decorator_1.GetUser)('userId')),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "rateEvent", null);
__decorate([
    (0, common_1.Get)('health'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], CustomerController.prototype, "getHealth", null);
exports.CustomerController = CustomerController = CustomerController_1 = __decorate([
    (0, common_1.Controller)('customer'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [customer_service_1.CustomerService])
], CustomerController);
//# sourceMappingURL=customer.controller.js.map