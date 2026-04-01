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
exports.PassesController = void 0;
const common_1 = require("@nestjs/common");
const passes_service_1 = require("./passes.service");
const create_pass_dto_1 = require("./dto/create-pass.dto");
const jwt_auth_guard_1 = require("../../../auth/jwt-auth.guard");
let PassesController = class PassesController {
    passesService;
    constructor(passesService) {
        this.passesService = passesService;
    }
    async findAll() {
        return this.passesService.findAll();
    }
    async findOne(id) {
        return this.passesService.findOne(id);
    }
    async create(dto) {
        return this.passesService.create(dto);
    }
    async update(id, dto) {
        return this.passesService.update(id, dto);
    }
    async remove(id) {
        return this.passesService.remove(id);
    }
};
exports.PassesController = PassesController;
__decorate([
    (0, common_1.Get)('passes'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PassesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('passes/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PassesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)('passes'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_pass_dto_1.CreatePassDto]),
    __metadata("design:returntype", Promise)
], PassesController.prototype, "create", null);
__decorate([
    (0, common_1.Put)('passes/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_pass_dto_1.UpdatePassDto]),
    __metadata("design:returntype", Promise)
], PassesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('passes/:id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PassesController.prototype, "remove", null);
exports.PassesController = PassesController = __decorate([
    (0, common_1.Controller)('admin'),
    __metadata("design:paramtypes", [passes_service_1.PassesService])
], PassesController);
//# sourceMappingURL=passes.controller.js.map