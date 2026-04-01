import { CustomerService } from './customer.service';
export declare class CustomerController {
    private readonly customerService;
    private readonly logger;
    constructor(customerService: CustomerService);
    getSummary(userId: string): Promise<{
        success: boolean;
        data: {
            user: {
                name: string | null | undefined;
                email: string | undefined;
            };
            activePass: {
                holderName: string | null | undefined;
                tierName: string;
                accessCode: string;
                eventName: string;
                qrCode: string;
                status: string;
                date: string;
                location: string | null;
            } | null;
            wallet: {
                balance: number;
                points: number;
                vouchers: number;
                credits: number;
                thisWeekChange: number;
            };
            upcomingSessions: {
                time: string;
                title: string;
                status: string;
            }[];
            stats: {
                activeTickets: number;
                pendingOrders: number;
                loyaltyPoints: number;
            };
        };
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
    getFeaturedBooths(): Promise<{
        success: boolean;
        data: {
            id: string;
            name: string;
            description: string;
            location: string;
            category: string;
            image: string;
            boothNumber: string;
        }[];
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
    getAllBooths(): Promise<{
        success: boolean;
        data: {
            id: string;
            name: string;
            description: string;
            location: string;
            category: string;
            image: string;
            boothNumber: string;
            isLive: boolean;
        }[];
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
    getBoothById(id: string): Promise<{
        success: boolean;
        message: string;
        data?: undefined;
    } | {
        success: boolean;
        data: {
            id: string;
            name: string;
            tagline: string | null;
            location: string;
            description: string | null;
            banner: string;
            logo: string | null;
            manager: string;
            email: string | null;
            live: boolean;
            products: {
                id: string;
                name: string;
                price: string;
                image: string;
                category: import("@prisma/client").$Enums.ProductCategory;
            }[];
            schedule: {
                id: string;
                time: string;
                event: string;
                description: string | null;
            }[];
        };
        message?: undefined;
    }>;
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
    getTickets(userId: string): Promise<{
        success: boolean;
        data: {
            id: string;
            event: string;
            type: string | undefined;
            date: string;
            location: string | null;
            status: string;
            bundle: string[];
            qrCode: string;
        }[];
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
    getOrders(userId: string): Promise<{
        success: boolean;
        data: ({
            booth: {
                id: string;
                name: string;
                category: string | null;
            };
            items: ({
                product: {
                    name: string;
                    price: import("@prisma/client/runtime/library").Decimal;
                    image: string | null;
                };
            } & {
                id: string;
                price: import("@prisma/client/runtime/library").Decimal;
                quantity: number;
                productId: string;
                orderId: string;
            })[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            type: import("@prisma/client").$Enums.FulfilmentType;
            userId: string;
            boothId: string;
            status: import("@prisma/client").$Enums.OrderStatus;
            fulfilmentSlotId: string | null;
            fulfilmentPointId: string | null;
            totalAmount: import("@prisma/client/runtime/library").Decimal;
            eventId: string;
            channel: import("@prisma/client").$Enums.SalesChannel;
            campaignId: string | null;
            salesAssetId: string | null;
        })[];
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
    getWallet(userId: string): Promise<{
        success: boolean;
        message: string;
        data?: undefined;
    } | {
        success: boolean;
        data: {
            points: number;
            cash: number;
            vouchers: number;
            credits: number;
            transactions: {
                date: string;
                desc: string;
                status: string;
                amount: string;
                isCredit: boolean;
                ref: string;
            }[];
        };
        message?: undefined;
    }>;
    getRewards(): Promise<{
        success: boolean;
        data: {
            availableRewards: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                type: string;
                title: string;
                active: boolean;
                cost: number;
            }[];
            waysToEarn: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                points: string;
                active: boolean;
                action: string;
            }[];
            tiers: {
                id: string;
                name: string;
                createdAt: Date;
                updatedAt: Date;
                points: number;
                active: boolean;
            }[];
        };
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
    redeemReward(userId: string, rewardId: string): Promise<{
        success: boolean;
        message: string;
    }>;
    getAppointments(userId: string): Promise<{
        success: boolean;
        data: ({
            booth: {
                id: string;
                name: string;
                location: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            userId: string;
            boothId: string;
            status: string;
            startTime: Date;
            endTime: Date;
            notes: string | null;
        })[];
        message?: undefined;
    } | {
        success: boolean;
        message: string;
        data?: undefined;
    }>;
    getProfile(userId: string): Promise<{
        success: boolean;
        message: string;
        data?: undefined;
    } | {
        success: boolean;
        data: {
            id: string;
            email: string;
            name: string | null;
            role: import("@prisma/client").$Enums.Role;
            qrCode: string | null;
            createdAt: Date;
            referredBy: {
                email: string;
                name: string | null;
            } | null;
        };
        message?: undefined;
    }>;
    rateEvent(userId: string, eventId: string, feedback: {
        rating: number;
        review: string;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
    getHealth(): Promise<{
        success: boolean;
        status: string;
        service: string;
        timestamp: string;
    }>;
}
