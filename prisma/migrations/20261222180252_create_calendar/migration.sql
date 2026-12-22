-- CreateTable
CREATE TABLE "schema_content_management"."table_calendar" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "type" VARCHAR(50) NOT NULL,
    "start_date" TIMESTAMPTZ(6) NOT NULL,
    "end_date" TIMESTAMPTZ(6) NOT NULL,
    "is_all_day" BOOLEAN NOT NULL DEFAULT false,
    "location" VARCHAR(255),
    "recurrence_rule" VARCHAR(1000),
    "created_by" UUID NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "modified_by" UUID,
    "modified_at" TIMESTAMPTZ(6),

    CONSTRAINT "table_calendar_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "table_calendar_start_date_end_date_idx" ON "schema_content_management"."table_calendar"("start_date", "end_date");

-- CreateIndex
CREATE INDEX "table_calendar_created_by_idx" ON "schema_content_management"."table_calendar"("created_by");
