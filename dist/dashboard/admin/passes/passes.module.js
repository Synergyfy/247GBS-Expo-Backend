"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PassesModule = void 0;
const common_1 = require("@nestjs/common");
const passes_controller_1 = require("./passes.controller");
const passes_service_1 = require("./passes.service");
const prisma_module_1 = require("../../../prisma/prisma.module");
let PassesModule = class PassesModule {
};
exports.PassesModule = PassesModule;
exports.PassesModule = PassesModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule],
        controllers: [passes_controller_1.PassesController],
        providers: [passes_service_1.PassesService],
        exports: [passes_service_1.PassesService],
    })
], PassesModule);
//# sourceMappingURL=passes.module.js.map