import { PassesService } from './passes.service';
import { CreatePassDto, UpdatePassDto } from './dto/create-pass.dto';
export declare class PassesController {
    private readonly passesService;
    constructor(passesService: PassesService);
    findAll(): Promise<{
        success: boolean;
        data: {
            id: string;
            name: string;
            description: string | null;
            price: number;
            quantity: number;
            type: string;
            features: string[];
            isPopular: boolean;
            status: string;
            eventName: string;
            eventId: string;
            createdAt: Date;
        }[];
    }>;
    findOne(id: string): Promise<{
        success: boolean;
        data: {
            price: number;
            eventName: string;
            event: {
                name: string;
            };
            id: string;
            name: string;
            createdAt: Date;
            type: string;
            description: string | null;
            status: string;
            eventId: string;
            quantity: number;
            saleStart: Date | null;
            saleEnd: Date | null;
            transferable: boolean;
            refundable: boolean;
            rules: string | null;
            accessZones: string[];
            isPopular: boolean;
            features: string[];
            stockTracking: boolean;
            autoLock: boolean;
            waitlist: boolean;
        };
    }>;
    create(dto: CreatePassDto): Promise<{
        success: boolean;
        data: {
            price: number;
            id: string;
            name: string;
            createdAt: Date;
            type: string;
            description: string | null;
            status: string;
            eventId: string;
            quantity: number;
            saleStart: Date | null;
            saleEnd: Date | null;
            transferable: boolean;
            refundable: boolean;
            rules: string | null;
            accessZones: string[];
            isPopular: boolean;
            features: string[];
            stockTracking: boolean;
            autoLock: boolean;
            waitlist: boolean;
        };
    }>;
    update(id: string, dto: UpdatePassDto): Promise<{
        success: boolean;
        data: {
            price: number;
            id: string;
            name: string;
            createdAt: Date;
            type: string;
            description: string | null;
            status: string;
            eventId: string;
            quantity: number;
            saleStart: Date | null;
            saleEnd: Date | null;
            transferable: boolean;
            refundable: boolean;
            rules: string | null;
            accessZones: string[];
            isPopular: boolean;
            features: string[];
            stockTracking: boolean;
            autoLock: boolean;
            waitlist: boolean;
        };
    }>;
    remove(id: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
