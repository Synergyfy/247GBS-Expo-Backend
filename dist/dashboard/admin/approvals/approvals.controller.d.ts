import { ApprovalsService } from './approvals.service';
export declare class ApprovalsController {
    private readonly approvalsService;
    constructor(approvalsService: ApprovalsService);
    getPendingApprovals(): Promise<{
        events: {
            id: string;
            name: string;
            createdAt: Date;
            type: string;
            organizer: string;
        }[];
        financeTickets: ({
            booth: {
                name: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            type: string;
            description: string;
            boothId: string;
            status: string;
            subject: string;
            priority: string;
        })[];
    }>;
    approveEvent(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        description: string | null;
        format: string | null;
        location: string | null;
        category: string;
        ownerId: string | null;
        status: import("@prisma/client").$Enums.EventStatus;
        startDate: Date;
        endDate: Date;
        organizer: string;
        fullImage: string | null;
        videoUrl: string | null;
        benefits: string[];
        rating: import("@prisma/client/runtime/library").Decimal | null;
        reviews: number | null;
        price: import("@prisma/client/runtime/library").Decimal;
        capacity: number;
        boothLayout: import("@prisma/client/runtime/library").JsonValue | null;
    }>;
    rejectEvent(id: string): Promise<{
        message: string;
    }>;
    approveFinanceTicket(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        description: string;
        boothId: string;
        status: string;
        subject: string;
        priority: string;
    }>;
    rejectFinanceTicket(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        description: string;
        boothId: string;
        status: string;
        subject: string;
        priority: string;
    }>;
}
