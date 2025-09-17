import { MigrationInterface, QueryRunner } from "typeorm";
export declare class AddPasswordResetFields1754406710886 implements MigrationInterface {
    name: string;
    up(queryRunner: QueryRunner): Promise<void>;
    down(queryRunner: QueryRunner): Promise<void>;
}
