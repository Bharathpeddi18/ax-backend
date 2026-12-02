-- Initial migration: AX Backend
-- Fresh PostgreSQL database only; baseline instead on matching existing databases.
-- Application structure only; no seed data or migration tracking table.

CREATE SCHEMA IF NOT EXISTS schema_content_management;

CREATE SCHEMA IF NOT EXISTS schema_users;

CREATE TABLE schema_content_management.table_announcements (
    title character varying(256) NOT NULL,
    description text NOT NULL,
    expiry_date timestamp with time zone NOT NULL,
    is_archived boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    modified_at timestamp with time zone NOT NULL,
    modified_by uuid NOT NULL,
    created_by uuid NOT NULL,
    id integer NOT NULL
);

ALTER TABLE schema_content_management.table_announcements ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME schema_content_management.table_announcements_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);

CREATE TABLE schema_content_management.table_calendar (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title character varying(256) NOT NULL,
    description text,
    start_date timestamp with time zone NOT NULL,
    end_date timestamp with time zone NOT NULL,
    is_all_day boolean NOT NULL,
    recurrence_type character varying(20) DEFAULT 'none'::character varying NOT NULL,
    is_archived boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    modified_at timestamp with time zone NOT NULL,
    created_by uuid NOT NULL,
    modified_by uuid NOT NULL,
    CONSTRAINT valid_event_dates CHECK ((end_date > start_date)),
    CONSTRAINT valid_recurrence_type CHECK (((recurrence_type)::text = ANY ((ARRAY['none'::character varying, 'daily'::character varying, 'weekly'::character varying, 'monthly'::character varying, 'yearly'::character varying])::text[])))
);

CREATE TABLE schema_content_management.table_knowledge_articles (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title character varying(256) NOT NULL,
    description text NOT NULL,
    is_archived boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone NOT NULL,
    modified_at timestamp with time zone NOT NULL,
    created_by uuid NOT NULL,
    modified_by uuid NOT NULL
);

CREATE TABLE schema_content_management.table_point_of_contacts (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    user_id uuid NOT NULL,
    role character varying(256) NOT NULL,
    mobile_number character varying(20) NOT NULL,
    is_archived boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    modified_at timestamp with time zone NOT NULL,
    created_by uuid NOT NULL,
    modified_by uuid NOT NULL
);

CREATE TABLE schema_content_management.table_policy_memos_guidelines (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title character varying(256) NOT NULL,
    type character varying(10) NOT NULL,
    is_archived boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    modified_at timestamp with time zone NOT NULL,
    created_by uuid NOT NULL,
    modified_by uuid NOT NULL,
    blob_id uuid,
    parent_id uuid,
    CONSTRAINT prevent_self_parent CHECK ((parent_id <> id)),
    CONSTRAINT valid_blob CHECK (((((type)::text = 'file'::text) AND (blob_id IS NOT NULL)) OR (((type)::text = 'folder'::text) AND (blob_id IS NULL)))),
    CONSTRAINT valid_type CHECK (((type)::text = ANY ((ARRAY['file'::character varying, 'folder'::character varying])::text[])))
);

CREATE TABLE schema_content_management.table_question_and_answers (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    question character varying(256) NOT NULL,
    answer text NOT NULL,
    is_archived boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone NOT NULL,
    modified_at timestamp with time zone NOT NULL,
    created_by uuid NOT NULL,
    modified_by uuid NOT NULL
);

CREATE TABLE schema_content_management.table_quick_links (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    title character varying(256) NOT NULL,
    link text NOT NULL,
    is_archived boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone NOT NULL,
    modified_at timestamp with time zone NOT NULL,
    created_by uuid NOT NULL,
    modified_by uuid NOT NULL
);

CREATE TABLE schema_users.table_users (
    id uuid DEFAULT gen_random_uuid() NOT NULL,
    first_name character varying(256) NOT NULL,
    last_name character varying(256),
    email character varying(256) NOT NULL,
    user_name character varying(256) NOT NULL,
    password_hash text NOT NULL,
    is_active boolean NOT NULL,
    is_archived boolean NOT NULL,
    created_at timestamp with time zone NOT NULL,
    modified_at timestamp with time zone NOT NULL,
    created_by uuid NOT NULL,
    modified_by uuid NOT NULL
);

ALTER TABLE ONLY schema_content_management.table_calendar
    ADD CONSTRAINT calendar_events_table_pkey PRIMARY KEY (id);

ALTER TABLE ONLY schema_content_management.table_knowledge_articles
    ADD CONSTRAINT knowledge_graph_table_pkey PRIMARY KEY (id);

ALTER TABLE ONLY schema_content_management.table_point_of_contacts
    ADD CONSTRAINT points_of_contact_table_pkey PRIMARY KEY (id);

ALTER TABLE ONLY schema_content_management.table_policy_memos_guidelines
    ADD CONSTRAINT policy_memos_guidelines_table_pkey PRIMARY KEY (id);

ALTER TABLE ONLY schema_content_management.table_question_and_answers
    ADD CONSTRAINT question_and_answers_table_pkey PRIMARY KEY (id);

ALTER TABLE ONLY schema_content_management.table_quick_links
    ADD CONSTRAINT quick_links_table_pkey PRIMARY KEY (id);

ALTER TABLE ONLY schema_content_management.table_announcements
    ADD CONSTRAINT table_announcements_pkey PRIMARY KEY (id);

ALTER TABLE ONLY schema_users.table_users
    ADD CONSTRAINT users_table_email_key UNIQUE (email);

ALTER TABLE ONLY schema_users.table_users
    ADD CONSTRAINT users_table_pkey PRIMARY KEY (id);

ALTER TABLE ONLY schema_content_management.table_announcements
    ADD CONSTRAINT announcements_table_created_by_fkey FOREIGN KEY (created_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_announcements
    ADD CONSTRAINT announcements_table_modified_by_fkey FOREIGN KEY (modified_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_calendar
    ADD CONSTRAINT calendar_events_table_created_by_fkey FOREIGN KEY (created_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_calendar
    ADD CONSTRAINT calendar_events_table_modified_by_fkey FOREIGN KEY (modified_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_knowledge_articles
    ADD CONSTRAINT knowledge_graph_table_created_by_fkey FOREIGN KEY (created_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_knowledge_articles
    ADD CONSTRAINT knowledge_graph_table_modified_by_fkey FOREIGN KEY (modified_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_point_of_contacts
    ADD CONSTRAINT points_of_contact_table_created_by_fkey FOREIGN KEY (created_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_point_of_contacts
    ADD CONSTRAINT points_of_contact_table_modified_by_fkey FOREIGN KEY (modified_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_point_of_contacts
    ADD CONSTRAINT points_of_contact_table_user_id_fkey FOREIGN KEY (user_id) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_policy_memos_guidelines
    ADD CONSTRAINT policy_memos_guidelines_table_created_by_fkey FOREIGN KEY (created_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_policy_memos_guidelines
    ADD CONSTRAINT policy_memos_guidelines_table_modified_by_fkey FOREIGN KEY (modified_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_policy_memos_guidelines
    ADD CONSTRAINT policy_memos_guidelines_table_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES schema_content_management.table_policy_memos_guidelines(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_question_and_answers
    ADD CONSTRAINT question_and_answers_table_created_by_fkey FOREIGN KEY (created_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_question_and_answers
    ADD CONSTRAINT question_and_answers_table_modified_by_fkey FOREIGN KEY (modified_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_quick_links
    ADD CONSTRAINT quick_links_table_created_by_fkey FOREIGN KEY (created_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_content_management.table_quick_links
    ADD CONSTRAINT quick_links_table_modified_by_fkey FOREIGN KEY (modified_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_users.table_users
    ADD CONSTRAINT users_table_created_by_fkey FOREIGN KEY (created_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;

ALTER TABLE ONLY schema_users.table_users
    ADD CONSTRAINT users_table_modified_by_fkey FOREIGN KEY (modified_by) REFERENCES schema_users.table_users(id) ON DELETE RESTRICT;
