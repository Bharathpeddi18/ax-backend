-- AlterTable
ALTER TABLE "schema_content_management"."table_announcements" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();

-- AlterTable
ALTER TABLE "schema_users"."table_users" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();
ALTER TABLE "schema_users"."table_users" RENAME CONSTRAINT "users_table_pkey" TO "table_announcements_pkey";
