/*
  Warnings:

  - Made the column `modified_by` on table `table_calendar` required. This step will fail if there are existing NULL values in that column.
  - Made the column `modified_at` on table `table_calendar` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "schema_content_management"."table_calendar" ALTER COLUMN "created_at" DROP DEFAULT,
ALTER COLUMN "modified_by" SET NOT NULL,
ALTER COLUMN "modified_at" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_calendar" ADD CONSTRAINT "table_calendar_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_calendar" ADD CONSTRAINT "table_calendar_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;
