export declare class CreatePassDto {
    name: string;
    description?: string;
    price: number;
    quantity: number;
    type: string;
    features?: string[];
    isPopular?: boolean;
    eventId: string;
}
export declare class UpdatePassDto {
    name?: string;
    description?: string;
    price?: number;
    quantity?: number;
    type?: string;
    features?: string[];
    isPopular?: boolean;
}
