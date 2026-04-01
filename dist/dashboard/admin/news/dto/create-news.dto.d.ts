export declare class CreateNewsDto {
    title: string;
    category: string;
    excerpt?: string;
    content: string;
    image?: string;
    published?: boolean;
    featured?: boolean;
    trending?: boolean;
}
export declare class UpdateNewsDto {
    title?: string;
    category?: string;
    excerpt?: string;
    content?: string;
    image?: string;
    published?: boolean;
    featured?: boolean;
    trending?: boolean;
}
