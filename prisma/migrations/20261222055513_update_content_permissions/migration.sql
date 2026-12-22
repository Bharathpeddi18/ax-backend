-- CreateTable
CREATE TABLE "schema_content_management"."table_knowledge_articles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "is_archived" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL,
    "modified_at" TIMESTAMPTZ(6) NOT NULL,
    "created_by" UUID NOT NULL,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "table_knowledge_articles_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_knowledge_articles" ADD CONSTRAINT "table_knowledge_articles_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_knowledge_articles" ADD CONSTRAINT "table_knowledge_articles_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;
