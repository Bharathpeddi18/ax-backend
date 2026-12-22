/*
  Warnings:

  - Made the column `description` on table `table_calendar` required. This step will fail if there are existing NULL values in that column.
  - Made the column `location` on table `table_calendar` required. This step will fail if there are existing NULL values in that column.
  - Made the column `recurrence_rule` on table `table_calendar` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "schema_content_management"."table_calendar" ALTER COLUMN "description" SET NOT NULL,
ALTER COLUMN "location" SET NOT NULL,
ALTER COLUMN "recurrence_rule" SET NOT NULL;
