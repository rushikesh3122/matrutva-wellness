-- Policy details edited in /admin → Settings → Policies. Run once in Supabase → SQL Editor, after 08.
-- Safe to run again.
alter table public.settings add column if not exists legal_name text check (legal_name is null or length(legal_name) <= 120);
alter table public.settings add column if not exists grievance_officer text check (grievance_officer is null or length(grievance_officer) <= 120);
alter table public.settings add column if not exists damage_report_hours integer not null default 48 check (damage_report_hours between 1 and 720);
alter table public.settings add column if not exists return_days integer not null default 7 check (return_days between 0 and 90);
alter table public.settings add column if not exists refund_days integer not null default 7 check (refund_days between 1 and 60);
notify pgrst, 'reload schema';
