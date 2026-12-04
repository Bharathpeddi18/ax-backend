/*
  Warnings:

  - The primary key for the `table_announcements` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Changed the type of `id` on the `table_announcements` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "schema_content_management"."table_announcements" DROP CONSTRAINT "table_announcements_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" UUID NOT NULL,
ADD CONSTRAINT "table_announcements_pkey" PRIMARY KEY ("id");
