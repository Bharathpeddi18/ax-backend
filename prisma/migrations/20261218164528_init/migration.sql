-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "schema_content_management";

-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "schema_users";

-- CreateTable
CREATE TABLE "schema_users"."table_users" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "first_name" VARCHAR(255) NOT NULL,
    "last_name" VARCHAR(255),
    "gender" VARCHAR(20) NOT NULL,
    "email" VARCHAR(255),
    "mobile_number" VARCHAR(20) NOT NULL,
    "photo_url" TEXT,
    "password_hash" TEXT NOT NULL,
    "group_id" UUID NOT NULL,
    "is_active" BOOLEAN NOT NULL,
    "is_archived" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL,
    "modified_at" TIMESTAMPTZ(6) NOT NULL,
    "created_by" UUID NOT NULL,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "users_table_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "schema_users"."table_permissions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "title" VARCHAR(100) NOT NULL,
    "code" VARCHAR(100) NOT NULL,

    CONSTRAINT "table_permissions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "schema_users"."table_groups" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "title" VARCHAR(100) NOT NULL,
    "code" VARCHAR(50) NOT NULL,
    "description" TEXT,

    CONSTRAINT "table_groups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "schema_users"."table_mapping_group_permissions" (
    "group_id" UUID NOT NULL,
    "permission_id" UUID NOT NULL,

    CONSTRAINT "table_mapping_group_permissions_pkey" PRIMARY KEY ("group_id","permission_id")
);

-- CreateTable
CREATE TABLE "schema_users"."table_refresh_tokens" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "token_hash" TEXT NOT NULL,
    "expiry_date" TIMESTAMPTZ(6) NOT NULL,
    "is_revoked" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL,
    "created_by" UUID NOT NULL,
    "revoked_at" TIMESTAMPTZ(6),

    CONSTRAINT "table_refresh_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "schema_content_management"."table_announcements" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "expiry_date" TIMESTAMPTZ(6) NOT NULL,
    "is_archived" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL,
    "modified_at" TIMESTAMPTZ(6) NOT NULL,
    "created_by" UUID NOT NULL,
    "modified_by" UUID NOT NULL,

    CONSTRAINT "table_announcements_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_table_email_key" ON "schema_users"."table_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "users_table_mobile_key" ON "schema_users"."table_users"("mobile_number");

-- CreateIndex
CREATE INDEX "table_users_group_id_idx" ON "schema_users"."table_users"("group_id");

-- CreateIndex
CREATE UNIQUE INDEX "table_permissions_title_key" ON "schema_users"."table_permissions"("title");

-- CreateIndex
CREATE UNIQUE INDEX "table_permissions_code_key" ON "schema_users"."table_permissions"("code");

-- CreateIndex
CREATE UNIQUE INDEX "table_groups_title_key" ON "schema_users"."table_groups"("title");

-- CreateIndex
CREATE UNIQUE INDEX "table_groups_code_key" ON "schema_users"."table_groups"("code");

-- CreateIndex
CREATE INDEX "table_mapping_group_permissions_permission_id_idx" ON "schema_users"."table_mapping_group_permissions"("permission_id");

-- CreateIndex
CREATE UNIQUE INDEX "table_refresh_tokens_token_hash_key" ON "schema_users"."table_refresh_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "table_refresh_tokens_user_id_idx" ON "schema_users"."table_refresh_tokens"("user_id");

-- CreateIndex
CREATE INDEX "table_refresh_tokens_expiry_date_idx" ON "schema_users"."table_refresh_tokens"("expiry_date");

-- AddForeignKey
ALTER TABLE "schema_users"."table_users" ADD CONSTRAINT "users_table_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_users"."table_users" ADD CONSTRAINT "users_table_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_users"."table_users" ADD CONSTRAINT "table_users_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "schema_users"."table_groups"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_users"."table_mapping_group_permissions" ADD CONSTRAINT "table_mapping_group_permissions_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "schema_users"."table_groups"("id") ON DELETE CASCADE ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_users"."table_mapping_group_permissions" ADD CONSTRAINT "table_mapping_group_permissions_permission_id_fkey" FOREIGN KEY ("permission_id") REFERENCES "schema_users"."table_permissions"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_users"."table_refresh_tokens" ADD CONSTRAINT "table_refresh_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_announcements" ADD CONSTRAINT "table_announcements_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "schema_content_management"."table_announcements" ADD CONSTRAINT "table_announcements_modified_by_fkey" FOREIGN KEY ("modified_by") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;
