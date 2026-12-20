import { MigrationInterface, QueryRunner } from 'typeorm';

export class StoreTables1766200000000 implements MigrationInterface {
  name = 'StoreTables1766200000000';

  async up(queryRunner: QueryRunner): Promise<void> {
    // "products" already exists in databases created in Lab 10, so only add to it.
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "products" (
        "id" SERIAL PRIMARY KEY,
        "name" varchar(100) NOT NULL,
        "price" numeric(10,2) NOT NULL,
        "category" varchar(50) NOT NULL,
        "createdAt" timestamp NOT NULL DEFAULT now(),
        "updatedAt" timestamp NOT NULL DEFAULT now()
      )`);
    await queryRunner.query(`
      ALTER TABLE "products"
        ADD COLUMN IF NOT EXISTS "description" varchar(255),
        ADD COLUMN IF NOT EXISTS "emoji" varchar(16),
        ADD COLUMN IF NOT EXISTS "color" varchar(7)`);

    await queryRunner.query(`
      CREATE TABLE "users" (
        "id" SERIAL PRIMARY KEY,
        "name" varchar(100) NOT NULL,
        "email" varchar(255) NOT NULL UNIQUE,
        "passwordHash" varchar(255) NOT NULL,
        "createdAt" timestamp NOT NULL DEFAULT now()
      )`);
    await queryRunner.query(`
      CREATE TABLE "sessions" (
        "tokenHash" char(64) PRIMARY KEY,
        "userId" integer NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
        "expiresAt" timestamptz NOT NULL
      )`);
    await queryRunner.query(`
      CREATE TABLE "reviews" (
        "id" SERIAL PRIMARY KEY,
        "reviewer" varchar(100) NOT NULL,
        "rating" smallint NOT NULL CHECK ("rating" BETWEEN 1 AND 5),
        "review" varchar(2000) NOT NULL,
        "productId" integer REFERENCES "products"("id") ON DELETE SET NULL,
        "createdAt" timestamp NOT NULL DEFAULT now()
      )`);
    await queryRunner.query(`
      CREATE TABLE "orders" (
        "id" SERIAL PRIMARY KEY,
        "userId" integer REFERENCES "users"("id") ON DELETE SET NULL,
        "name" varchar(100) NOT NULL,
        "email" varchar(255) NOT NULL,
        "phone" varchar(15) NOT NULL,
        "address" varchar(255) NOT NULL,
        "city" varchar(100) NOT NULL,
        "country" varchar(100) NOT NULL,
        "zip" varchar(10) NOT NULL,
        "total" numeric(14,2) NOT NULL,
        "createdAt" timestamp NOT NULL DEFAULT now()
      )`);
    await queryRunner.query(`
      CREATE TABLE "order_items" (
        "id" SERIAL PRIMARY KEY,
        "orderId" integer NOT NULL REFERENCES "orders"("id") ON DELETE CASCADE,
        "productId" integer REFERENCES "products"("id") ON DELETE SET NULL,
        "productName" varchar(100) NOT NULL,
        "unitPrice" numeric(10,2) NOT NULL,
        "quantity" integer NOT NULL CHECK ("quantity" > 0)
      )`);

    // The products and reviews that used to be hardcoded in the HTML page.
    await queryRunner.query(`
      INSERT INTO "products" ("name", "price", "category", "description", "emoji", "color") VALUES
        ('Stoneware Mug Pair', 18, 'Drinkware', 'Two 350 ml mugs, dishwasher safe.', '☕', '#fde9c9'),
        ('Burr Coffee Grinder', 65, 'Equipment', 'Conical burrs with 15 grind settings.', '⚙️', '#dbe7f3'),
        ('Gooseneck Kettle', 59, 'Equipment', 'Steady pour, 1 L stainless steel.', '🫖', '#e3efe0'),
        ('Single-Origin Beans', 24, 'Coffee', '1 kg of whole beans, roasted weekly.', '🫘', '#f1dcd6'),
        ('Insulated Tumbler', 28, 'Drinkware', 'Keeps drinks hot for eight hours.', '🥤', '#e6e0f2'),
        ('Paper Filters', 9, 'Accessories', '200 cone filters, size 02.', '📄', '#f3efd4')`);
    await queryRunner.query(`
      INSERT INTO "reviews" ("reviewer", "rating", "review", "productId")
      SELECT v.reviewer, v.rating, v.review,
        (SELECT max(p."id") FROM "products" p WHERE p."name" = v.product)
      FROM (VALUES
        (1, 'Daniyal A.', 5, 'Roasted just days before it arrived. Sweet, fruity, and nothing like supermarket beans.', 'Single-Origin Beans'),
        (2, 'Sana R.', 4, 'Sturdy and beautifully glazed. A little heavier than I expected, but they keep coffee warm for a long time.', 'Stoneware Mug Pair'),
        (3, 'Omar K.', 5, 'The pour is steady and the handle stays cool. It heats fast and looks great on the counter.', 'Gooseneck Kettle'),
        (4, 'Hira S.', 5, 'Quiet, consistent and easy to clean. My pour-overs finally taste the way my favourite cafe makes them.', 'Burr Coffee Grinder')
      ) AS v(position, reviewer, rating, review, product)
      ORDER BY v.position`);
  }

  // Keeps "products" and its rows, because the table predates this migration.
  async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      'DROP TABLE "order_items", "orders", "reviews", "sessions", "users"',
    );
    await queryRunner.query(
      'ALTER TABLE "products" DROP COLUMN "description", DROP COLUMN "emoji", DROP COLUMN "color"',
    );
  }
}
