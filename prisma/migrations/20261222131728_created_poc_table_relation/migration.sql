-- AlterTable
ALTER TABLE "schema_content_management"."table_points_of_contact" ALTER COLUMN "user_id" TYPE UUID USING "user_id"::uuid;

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_points_of_contact" ADD CONSTRAINT "table_points_of_contact_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;
