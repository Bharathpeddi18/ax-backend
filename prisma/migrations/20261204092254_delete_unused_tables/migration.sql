/*
  Warnings:

  - You are about to drop the `table_calendar` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `table_knowledge_articles` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `table_point_of_contacts` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `table_policy_memos_guidelines` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `table_question_and_answers` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `table_quick_links` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "schema_content_management"."table_calendar" DROP CONSTRAINT "calendar_events_table_created_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_calendar" DROP CONSTRAINT "calendar_events_table_modified_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_knowledge_articles" DROP CONSTRAINT "knowledge_graph_table_created_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_knowledge_articles" DROP CONSTRAINT "knowledge_graph_table_modified_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_point_of_contacts" DROP CONSTRAINT "points_of_contact_table_created_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_point_of_contacts" DROP CONSTRAINT "points_of_contact_table_modified_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_point_of_contacts" DROP CONSTRAINT "points_of_contact_table_user_id_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_policy_memos_guidelines" DROP CONSTRAINT "policy_memos_guidelines_table_created_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_policy_memos_guidelines" DROP CONSTRAINT "policy_memos_guidelines_table_modified_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_policy_memos_guidelines" DROP CONSTRAINT "policy_memos_guidelines_table_parent_id_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_question_and_answers" DROP CONSTRAINT "question_and_answers_table_created_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_question_and_answers" DROP CONSTRAINT "question_and_answers_table_modified_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_quick_links" DROP CONSTRAINT "quick_links_table_created_by_fkey";

-- DropForeignKey
ALTER TABLE "schema_content_management"."table_quick_links" DROP CONSTRAINT "quick_links_table_modified_by_fkey";

-- DropTable
DROP TABLE "schema_content_management"."table_calendar";

-- DropTable
DROP TABLE "schema_content_management"."table_knowledge_articles";

-- DropTable
DROP TABLE "schema_content_management"."table_point_of_contacts";

-- DropTable
DROP TABLE "schema_content_management"."table_policy_memos_guidelines";

-- DropTable
DROP TABLE "schema_content_management"."table_question_and_answers";

-- DropTable
DROP TABLE "schema_content_management"."table_quick_links";
