"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddEmailVerificationAndAuditLog1754419133272 = void 0;
class AddEmailVerificationAndAuditLog1754419133272 {
    constructor() {
        this.name = 'AddEmailVerificationAndAuditLog1754419133272';
    }
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "users" ADD "isEmailVerified" boolean NOT NULL DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "users" ADD "emailVerificationToken" text`);
        await queryRunner.query(`ALTER TABLE "users" ADD "emailVerificationTokenExpires" TIMESTAMP`);
        await queryRunner.query(`CREATE TABLE "audit_logs" ("id" SERIAL NOT NULL, "userId" integer, "action" character varying NOT NULL, "entity" character varying NOT NULL, "entityId" integer, "details" text, "ipAddress" character varying, "userAgent" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_audit_logs" PRIMARY KEY ("id"))`);
    }
    async down(queryRunner) {
        await queryRunner.query(`DROP TABLE "audit_logs"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "emailVerificationTokenExpires"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "emailVerificationToken"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "isEmailVerified"`);
    }
}
exports.AddEmailVerificationAndAuditLog1754419133272 = AddEmailVerificationAndAuditLog1754419133272;
//# sourceMappingURL=1754419133272-AddEmailVerificationAndAuditLog.js.map