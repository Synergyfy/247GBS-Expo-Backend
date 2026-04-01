import { VisitorsService } from './visitors.service';
export declare class VisitorsController {
    private readonly visitorsService;
    constructor(visitorsService: VisitorsService);
    getVisitors(): Promise<{
        success: boolean;
        data: {
            stats: {
                totalVisitors: number;
                scannedIn: number;
                pending: number;
                scanRate: number;
            };
            recentVisitors: {
                user: {
                    id: string;
                    email: string;
                    name: string | null;
                };
                event: {
                    id: string;
                    name: string;
                };
                id: string;
                createdAt: Date;
                type: string;
                channel: import("@prisma/client").$Enums.SalesChannel;
                price: import("@prisma/client/runtime/library").Decimal;
                scanned: boolean;
                scannedAt: Date | null;
            }[];
            topEventIds: (import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.TicketGroupByOutputType, "eventId"[]> & {
                _count: {
                    id: number;
                };
            })[];
        };
    }>;
    getAllVisitors(page: string, limit: string): Promise<{
        success: boolean;
        data: {
            user: {
                id: string;
                email: string;
                name: string | null;
            };
            event: {
                id: string;
                name: string;
            };
            id: string;
            createdAt: Date;
            type: string;
            channel: import("@prisma/client").$Enums.SalesChannel;
            price: import("@prisma/client/runtime/library").Decimal;
            scanned: boolean;
            scannedAt: Date | null;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
}
