/*
  Warnings:

  - You are about to drop the column `answers` on the `table_question_and_answers` table. All the data in the column will be lost.
  - Added the required column `answer` to the `table_question_and_answers` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "schema_content_management"."table_question_and_answers" DROP COLUMN "answers",
ADD COLUMN     "answer" TEXT NOT NULL;
