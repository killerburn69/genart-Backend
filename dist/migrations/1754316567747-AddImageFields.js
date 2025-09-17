"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddImageFields1754316567747 = void 0;
class AddImageFields1754316567747 {
    constructor() {
        this.name = 'AddImageFields1754316567747';
    }
    async up(queryRunner) {
        await queryRunner.query(`ALTER TABLE "users" ADD "profilePicture" text`);
        await queryRunner.query(`ALTER TABLE "cities" ADD "imageUrl" text`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "cities" DROP COLUMN "imageUrl"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "profilePicture"`);
    }
}
exports.AddImageFields1754316567747 = AddImageFields1754316567747;
//# sourceMappingURL=1754316567747-AddImageFields.js.map