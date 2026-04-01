import { VerificationService } from './verification.service';
export declare class VerificationController {
    private readonly verificationService;
    constructor(verificationService: VerificationService);
    verify(userId: string, eventId: string, ticketCode: string): Promise<{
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
