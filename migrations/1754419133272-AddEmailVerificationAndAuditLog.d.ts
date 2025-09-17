import { MigrationInterface, QueryRunner } from "typeorm";
export declare class AddEmailVerificationAndAuditLog1754419133272 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
