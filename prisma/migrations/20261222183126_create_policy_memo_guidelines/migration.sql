-- DropIndex
DROP INDEX "schema_content_management"."table_calendar_created_by_idx";

-- DropIndex
DROP INDEX "schema_content_management"."table_calendar_start_date_end_date_idx";

-- CreateTable
CREATE TABLE "schema_content_management"."table_policy_memo_guidelines" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "title" VARCHAR(255) NOT NULL,
    "type" VARCHAR(20) NOT NULL,
    "parent_id" UUID,
    "storage_key" VARCHAR(1000),
    "created_by" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL,
    "modified_by" UUID,
    "modified_at" TIMESTAMPTZ(6),

    CONSTRAINT "table_policy_memo_guidelines_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_policy_memo_guidelines" ADD CONSTRAINT "table_policy_memo_guidelines_parent_id_fkey" FOREIGN KEY ("parent_id") REFERENCES "schema_content_management"."table_policy_memo_guidelines"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
