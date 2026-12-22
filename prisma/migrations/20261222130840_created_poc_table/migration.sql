-- CreateTable
CREATE TABLE "schema_content_management"."table_points_of_contact" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" VARCHAR(255) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "is_archived" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL,
    "modified_at" TIMESTAMPTZ(6) NOT NULL,
    "created_by" UUID NOT NULL,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "table_points_of_contact_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_points_of_contact" ADD CONSTRAINT "table_points_of_contact_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_points_of_contact" ADD CONSTRAINT "table_points_of_contact_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;
