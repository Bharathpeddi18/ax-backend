/*
  Warnings:

  - You are about to drop the column `user_name` on the `table_users` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[mobile_number]` on the table `table_users` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "schema_users"."table_users" DROP COLUMN "user_name",
ADD COLUMN     "gender" VARCHAR(10),
ADD COLUMN     "mobile_number" VARCHAR(20),
ADD COLUMN     "photo_url" TEXT,
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "email" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "users_table_mobile_key" ON "schema_users"."table_users"("mobile_number");
