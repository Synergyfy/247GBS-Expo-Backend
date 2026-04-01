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
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../../prisma/prisma.service");
let NewsService = class NewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        const news = await this.prisma.news.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return {
            success: true,
            data: news
        };
    }
    async findOne(id) {
        const item = await this.prisma.news.findUnique({
            where: { id },
        });
        if (!item) {
            throw new common_1.NotFoundException(`News item with ID ${id} not found`);
        }
        return {
            success: true,
            data: item
        };
    }
    async create(dto) {
        const item = await this.prisma.news.create({
            data: {
                title: dto.title,
                category: dto.category,
                content: dto.content,
                excerpt: dto.excerpt,
                image: dto.image,
                published: dto.published ?? true,
                featured: dto.featured ?? false,
                trending: dto.trending ?? false,
            },
        });
        return {
            success: true,
            data: item
        };
    }
    async update(id, dto) {
        await this.findOne(id);
        const updated = await this.prisma.news.update({
            where: { id },
            data: {
                ...(dto.title !== undefined && { title: dto.title }),
                ...(dto.category !== undefined && { category: dto.category }),
                ...(dto.content !== undefined && { content: dto.content }),
                ...(dto.excerpt !== undefined && { excerpt: dto.excerpt }),
                ...(dto.image !== undefined && { image: dto.image }),
                ...(dto.published !== undefined && { published: dto.published }),
                ...(dto.featured !== undefined && { featured: dto.featured }),
                ...(dto.trending !== undefined && { trending: dto.trending }),
            },
        });
        return {
            success: true,
            data: updated
        };
    }
    async remove(id) {
        await this.findOne(id);
        await this.prisma.news.delete({ where: { id } });
        return { success: true, message: 'News item deleted' };
    }
    async getStats() {
        const [total, published, drafts] = await Promise.all([
            this.prisma.news.count(),
            this.prisma.news.count({ where: { published: true } }),
            this.prisma.news.count({ where: { published: false } }),
        ]);
        return {
            success: true,
            data: {
                total,
                published,
                drafts,
                views: '128K'
            }
        };
    }
};
exports.NewsService = NewsService;
exports.NewsService = NewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NewsService);
//# sourceMappingURL=news.service.js.map