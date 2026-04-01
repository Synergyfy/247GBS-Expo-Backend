import { PrismaService } from '../../../prisma/prisma.service';
export declare class EventsService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    getDiscoveryEvents(userId: string): Promise<{
        success: boolean;
        data: {
            id: string;
            title: string;
            date: string;
            location: string;
            price: string;
            category: string;
            isLive: boolean;
            image: string;
            description: string;
            benefits: string[];
            rating: number;
            reviews: number;
            videoUrl: string;
            organizer: string;
            hasJoined: boolean;
            tiers: {
                id: string;
                name: string;
                price: number;
            }[];
        }[];
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
    rateEvent(userId: string, eventId: string, rating: number, review: string): Promise<{
        success: boolean;
        message: string;
    }>;
    getSchedule(eventId?: string): Promise<{
        success: boolean;
        data: {
            id: string;
            time: string;
            duration: string;
            title: string;
            speaker: string;
            role: string;
            track: string;
            type: string;
            status: string;
            isLive: boolean;
            tags: string[];
        }[];
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
}
