/*
  Warnings:

  - Added the required column `created_by` to the `table_refresh_tokens` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "schema_users"."table_refresh_tokens" ADD COLUMN     "created_by" UUID NOT NULL;
