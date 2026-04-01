import { NewsService } from './news.service';
import { CreateNewsDto, UpdateNewsDto } from './dto/create-news.dto';
export declare class NewsController {
    private readonly newsService;
    constructor(newsService: NewsService);
    findAll(): Promise<{
        success: boolean;
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            category: string;
            image: string | null;
            excerpt: string | null;
            content: string;
            published: boolean;
            featured: boolean;
            trending: boolean;
            author: string;
            views: number;
        }[];
    }>;
    getStats(): Promise<{
        success: boolean;
        data: {
            total: number;
            published: number;
            drafts: number;
            views: string;
        };
    }>;
    findOne(id: string): Promise<{
        success: boolean;
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            category: string;
            image: string | null;
            excerpt: string | null;
            content: string;
            published: boolean;
            featured: boolean;
            trending: boolean;
            author: string;
            views: number;
        };
    }>;
    create(dto: CreateNewsDto): Promise<{
        success: boolean;
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            category: string;
            image: string | null;
            excerpt: string | null;
            content: string;
            published: boolean;
            featured: boolean;
            trending: boolean;
            author: string;
            views: number;
        };
    }>;
    update(id: string, dto: UpdateNewsDto): Promise<{
        success: boolean;
        data: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string;
            category: string;
            image: string | null;
            excerpt: string | null;
            content: string;
            published: boolean;
            featured: boolean;
            trending: boolean;
            author: string;
            views: number;
        };
    }>;
    remove(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
