import { Repository } from 'typeorm';
import { AuditLog } from '../entities/audit-log.entity';
export declare class AuditService {
    private auditLogRepository;
    constructor(auditLogRepository: Repository<AuditLog>);
    log(userId: number | null, action: string, entity: string, entityId?: number, details?: string, ipAddress?: string, userAgent?: string): Promise<void>;
    getUserActivity(userId: number, limit?: number): Promise<AuditLog[]>;
    getRecentActivity(limit?: number): Promise<AuditLog[]>;
}
