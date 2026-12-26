/*
  Warnings:

  - You are about to drop the column `code` on the `table_permissions` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "schema_users"."table_permissions_code_key";

-- AlterTable
ALTER TABLE "schema_users"."table_permissions" DROP COLUMN "code";
