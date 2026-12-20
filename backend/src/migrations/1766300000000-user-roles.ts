import { MigrationInterface, QueryRunner } from 'typeorm';

export class UserRoles1766300000000 implements MigrationInterface {
  name = 'UserRoles1766300000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users"
        ADD COLUMN "role" varchar(20) NOT NULL DEFAULT 'customer'
        CHECK ("role" IN ('customer', 'admin'))`);
    // Order dates are now shown to people, so they need a time zone.
    await queryRunner.query(
      'ALTER TABLE "orders" ALTER COLUMN "createdAt" TYPE timestamptz',
    );
    await queryRunner.query(
      'CREATE INDEX "orders_userId_idx" ON "orders" ("userId")',
    );
  }

  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('DROP INDEX "orders_userId_idx"');
    await queryRunner.query(
      'ALTER TABLE "orders" ALTER COLUMN "createdAt" TYPE timestamp',
    );
    await queryRunner.query('ALTER TABLE "users" DROP COLUMN "role"');
  }
}
