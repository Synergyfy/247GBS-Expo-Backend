import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../../prisma/prisma.service';
import { CreateNewsDto, UpdateNewsDto } from './dto/create-news.dto';

@Injectable()
export class NewsService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll() {
        const news = await this.prisma.news.findMany({
            orderBy: { createdAt: 'desc' },
        });

        return {
            success: true,
            data: news
        };
    }

    async findOne(id: string) {
        const item = await this.prisma.news.findUnique({
            where: { id },
        });

        if (!item) {
            throw new NotFoundException(`News item with ID ${id} not found`);
        }

        return {
            success: true,
            data: item
        };
    }

    async create(dto: CreateNewsDto) {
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

    async update(id: string, dto: UpdateNewsDto) {
        // Ensure item exists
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

    async remove(id: string) {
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
                views: '128K' // Mock for now until we add tracking
            }
        };
    }
}
