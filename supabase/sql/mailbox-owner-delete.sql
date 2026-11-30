grant delete on public.temp_mail_inboxes to authenticated;
create policy inbox_owner_delete on public.temp_mail_inboxes for delete to authenticated using(user_id=(select auth.uid()) and expires_at>now());
