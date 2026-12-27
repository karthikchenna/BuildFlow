-- Run this SQL in your Supabase SQL editor to create the submissions table

create table if not exists contact_submissions (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text not null,
  company text,
  service text,
  message text,
  created_at timestamp with time zone default now()
);

-- Enable Row Level Security
alter table contact_submissions enable row level security;

-- Allow anyone to insert (anonymous submissions)
create policy "Allow anonymous insert"
  on contact_submissions
  for insert
  to anon
  with check (true);

-- Add read/unread tracking column
alter table contact_submissions add column if not exists is_read boolean default false;

-- Grant INSERT, SELECT, and UPDATE privileges to anon role
grant insert, select, update on public.contact_submissions to anon;

-- Allow anonymous read (admin dashboard)
create policy "Allow anonymous select"
  on contact_submissions
  for select
  to anon
  using (true);

-- Allow anonymous update (mark as read)
create policy "Allow anonymous update"
  on contact_submissions
  for update
  to anon
  using (true)
  with check (true);
