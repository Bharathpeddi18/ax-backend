-- CreateTable
CREATE TABLE "schema_users"."table_refresh_tokens" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "user_id" UUID NOT NULL,
    "token_hash" TEXT NOT NULL,
    "expiry_date" TIMESTAMPTZ(6) NOT NULL,
    "is_revoked" BOOLEAN NOT NULL,
    "created_at" TIMESTAMPTZ(6) NOT NULL,
    "revoked_at" TIMESTAMPTZ(6),

    CONSTRAINT "table_refresh_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "table_refresh_tokens_token_hash_key" ON "schema_users"."table_refresh_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "table_refresh_tokens_user_id_idx" ON "schema_users"."table_refresh_tokens"("user_id");

-- CreateIndex
CREATE INDEX "table_refresh_tokens_expiry_date_idx" ON "schema_users"."table_refresh_tokens"("expiry_date");

-- AddForeignKey
ALTER TABLE "schema_users"."table_refresh_tokens" ADD CONSTRAINT "table_refresh_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "schema_users"."table_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
