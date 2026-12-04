-- AlterTable
ALTER TABLE "schema_users"."table_users" ALTER COLUMN "gender" SET DATA TYPE VARCHAR(20);
ALTER TABLE "schema_users"."table_users" RENAME CONSTRAINT "table_announcements_pkey" TO "users_table_pkey";
