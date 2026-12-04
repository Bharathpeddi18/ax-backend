/*
  Warnings:

  - Made the column `gender` on table `table_users` required. This step will fail if there are existing NULL values in that column.
  - Made the column `mobile_number` on table `table_users` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "schema_users"."table_users" ALTER COLUMN "gender" SET NOT NULL,
ALTER COLUMN "mobile_number" SET NOT NULL;
