import { PrismaService } from '../../../prisma/prisma.service';
export declare class VerificationService {
    private prisma;
    constructor(prisma: PrismaService);
    private getBoothForUser;
    verifyTicket(userId: string, eventId: string, ticketCode: string): Promise<{
        status: string;
        user: string;
        ticketType: string;
        id: string;
        timestamp: string;
    }>;
    getStats(userId: string, eventId: string): Promise<{
        occupancy: {
            current: number;
            total: number;
        };
        liveLog: {
            user: string;
            ticketType: string;
            timestamp: string;
        }[];
    }>;
}
