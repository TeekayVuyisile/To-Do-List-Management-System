--
-- PostgreSQL database dump
--

-- Dumped from database version 17.6
-- Dumped by pg_dump version 17.6

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: check_task_deadlines(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.check_task_deadlines() RETURNS void
    LANGUAGE plpgsql
    AS $$
BEGIN
    UPDATE tasks 
    SET is_failed = TRUE, 
        updated_at = CURRENT_TIMESTAMP
    WHERE deadline_date < CURRENT_DATE 
      AND is_completed = FALSE 
      AND is_failed = FALSE;
END;
$$;


ALTER FUNCTION public.check_task_deadlines() OWNER TO postgres;

--
-- Name: update_updated_at_column(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.update_updated_at_column() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;


ALTER FUNCTION public.update_updated_at_column() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: tasks; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tasks (
    id SERIAL PRIMARY KEY,
    todo_list_id integer REFERENCES public.todo_lists(id) ON DELETE CASCADE,
    title character varying(255) NOT NULL,
    description text,
    is_completed boolean DEFAULT false,
    is_failed boolean DEFAULT false,
    deadline_date date,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.tasks OWNER TO postgres;

--
-- Name: todo_lists; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.todo_lists (
    id SERIAL PRIMARY KEY,
    user_id integer REFERENCES public.users(id) ON DELETE CASCADE,
    title character varying(255) NOT NULL,
    description text,
    created_date date DEFAULT CURRENT_DATE,
    deadline_date date,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.todo_lists OWNER TO postgres;

--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id SERIAL PRIMARY KEY,
    username character varying(50) NOT NULL UNIQUE,
    email character varying(100) NOT NULL UNIQUE,
    password_hash character varying(255) NOT NULL,
    first_name character varying(50),
    last_name character varying(50),
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: idx_tasks_deadline; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_tasks_deadline ON public.tasks USING btree (deadline_date);


--
-- Name: idx_tasks_todo_list_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_tasks_todo_list_id ON public.tasks USING btree (todo_list_id);


--
-- Name: idx_todo_lists_created_date; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_todo_lists_created_date ON public.todo_lists USING btree (created_date);


--
-- Name: idx_todo_lists_user_id; Type: INDEX; Schema: public; Owner: postgres
--

CREATE INDEX idx_todo_lists_user_id ON public.todo_lists USING btree (user_id);


--
-- Name: tasks update_tasks_updated_at; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON public.tasks FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: todo_lists update_todo_lists_updated_at; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER update_todo_lists_updated_at BEFORE UPDATE ON public.todo_lists FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();


--
-- Name: users update_users_updated_at; Type: TRIGGER; Schema: public; Owner: postgres
--

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();
