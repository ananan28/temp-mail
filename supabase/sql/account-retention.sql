alter policy inbox_owner_create on public.temp_mail_inboxes with check (user_id=(select auth.uid()) and expires_at>now() and (expires_at<=now()+interval '24 hours' or coalesce((select (auth.jwt()->>'is_anonymous')::boolean),true)=false));
create or replace function public.keep_my_mailboxes() returns void language sql security invoker set search_path='' as $$ update public.temp_mail_inboxes set expires_at='infinity'::timestamptz where user_id=auth.uid(); $$;
revoke all on function public.keep_my_mailboxes() from public,anon;
grant execute on function public.keep_my_mailboxes() to authenticated;
create policy inbox_owner_keep on public.temp_mail_inboxes for update to authenticated using(user_id=(select auth.uid()) and coalesce((select (auth.jwt()->>'is_anonymous')::boolean),true)=false) with check(user_id=(select auth.uid()) and expires_at='infinity'::timestamptz);
grant update(expires_at) on public.temp_mail_inboxes to authenticated;
