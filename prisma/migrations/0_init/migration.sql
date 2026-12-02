-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "students" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "class_id" INTEGER NOT NULL,
    "photo_id" UUID,

    CONSTRAINT "students_pkey" PRIMARY KEY ("id")
);

