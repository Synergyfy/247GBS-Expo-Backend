import { GovernanceService } from './governance.service';
export declare class GovernanceController {
    private readonly governanceService;
    constructor(governanceService: GovernanceService);
    getSystemAlerts(): Promise<{
        exceptions: ({
            booth: {
                name: string;
            };
        } & {
            message: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            type: import("@prisma/client").$Enums.ExceptionType;
            boothId: string;
            resolved: boolean;
        })[];
        openDisputesCount: number;
    }>;
    getBlockedIPs(): Promise<({
        booth: {
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        boothId: string;
        ip: string;
        reason: string | null;
    })[]>;
    blockIP(data: {
        ip: string;
        reason: string;
        boothId: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        boothId: string;
        ip: string;
        reason: string | null;
    }>;
    unblockIP(id: string): Promise<{
        id: string;
        createdAt: Date;
        boothId: string;
        ip: string;
        reason: string | null;
    }>;
    getFinanceTickets(): Promise<({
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
    })[]>;
    updateFinanceTicketStatus(id: string, status: string): Promise<{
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
    getUsers(): Promise<{
        id: string;
        email: string;
        name: string | null;
        role: import("@prisma/client").$Enums.Role;
        createdAt: Date;
    }[]>;
    updateUserRole(id: string, role: 'ADMIN' | 'BUSINESS' | 'CUSTOMER'): Promise<{
        id: string;
        email: string;
        password: string;
        name: string | null;
        role: import("@prisma/client").$Enums.Role;
        qrCode: string | null;
        createdAt: Date;
        updatedAt: Date;
        referrerId: string | null;
    }>;
}
