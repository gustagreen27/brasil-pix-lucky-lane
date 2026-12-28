CREATE TABLE public.simulation_states (user_id uuid NOT NULL, storage_key text NOT NULL CHECK(storage_key IN ('cart','tickets')), items jsonb NOT NULL DEFAULT '[]'::jsonb CHECK(jsonb_typeof(items) = 'array'), PRIMARY KEY(user_id, storage_key));
GRANT SELECT,INSERT,UPDATE,DELETE ON public.simulation_states TO authenticated;
GRANT ALL ON public.simulation_states TO service_role;
ALTER TABLE public.simulation_states ENABLE ROW LEVEL SECURITY;
CREATE POLICY simulation_read ON public.simulation_states FOR SELECT TO authenticated USING(user_id=(select auth.uid()));
CREATE POLICY simulation_create ON public.simulation_states FOR INSERT TO authenticated WITH CHECK(user_id=(select auth.uid()));
CREATE POLICY simulation_update ON public.simulation_states FOR UPDATE TO authenticated USING(user_id=(select auth.uid())) WITH CHECK(user_id=(select auth.uid()));
CREATE POLICY simulation_delete ON public.simulation_states FOR DELETE TO authenticated USING(user_id=(select auth.uid()));