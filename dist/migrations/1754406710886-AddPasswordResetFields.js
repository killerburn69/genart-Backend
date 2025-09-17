"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddPasswordResetFields1754406710886 = void 0;
class AddPasswordResetFields1754406710886 {
    constructor() {
        this.name = 'AddPasswordResetFields1754406710886';
    }
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "users" ADD "resetPasswordToken" text`);
        await queryRunner.query(`ALTER TABLE "users" ADD "resetPasswordExpires" TIMESTAMP`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "resetPasswordExpires"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "resetPasswordToken"`);
    }
}
exports.AddPasswordResetFields1754406710886 = AddPasswordResetFields1754406710886;
//# sourceMappingURL=1754406710886-AddPasswordResetFields.js.map