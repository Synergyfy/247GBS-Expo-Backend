import { PrismaService } from '../../../prisma/prisma.service';
export declare class VisitorsService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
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
    getAllVisitors(page?: number, limit?: number): Promise<{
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
