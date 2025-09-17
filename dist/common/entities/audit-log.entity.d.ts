export declare class AuditLog {
    id: number;
    userId?: number;
    action: string;
    entity: string;
    entityId?: number;
    details?: string;
    ipAddress?: string;
    userAgent?: string;
    createdAt: Date;
}
