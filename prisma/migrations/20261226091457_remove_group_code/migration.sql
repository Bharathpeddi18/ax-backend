/*
  Warnings:

  - You are about to drop the column `code` on the `table_groups` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "schema_users"."table_groups_code_key";

-- AlterTable
ALTER TABLE "schema_users"."table_groups" DROP COLUMN "code";
