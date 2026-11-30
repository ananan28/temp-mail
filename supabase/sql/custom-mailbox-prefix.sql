alter table public.temp_mail_inboxes drop constraint if exists temp_mail_inboxes_address_check;
alter table public.temp_mail_inboxes add constraint temp_mail_inboxes_address_check check(address ~ '^[a-z0-9]([a-z0-9._-]{0,30}[a-z0-9])?@[a-z0-9.-]+$' and split_part(address,'@',1) not like '%..%') not valid;
create or replace function public.create_temp_mail_inbox(p_domain text,p_prefix text) returns public.temp_mail_inboxes language plpgsql security invoker set search_path='' as $$
declare result public.temp_mail_inboxes; deadline timestamptz; prefix text:=nullif(lower(trim(p_prefix)),'');
begin
if auth.uid() is null then raise exception 'Authentication required';end if;
if not exists(select 1 from public.temp_mail_domains where domain=p_domain and enabled) then raise exception 'Unsupported receiving domain';end if;
if prefix is not null and (prefix !~ '^[a-z0-9]([a-z0-9._-]{0,30}[a-z0-9])?$' or prefix like '%..%') then raise exception 'Invalid prefix' using errcode='22023';end if;
deadline:=case when coalesce((auth.jwt()->>'is_anonymous')::boolean,true) then now()+interval '24 hours' else 'infinity'::timestamptz end;
for attempt in 1..20 loop begin
insert into public.temp_mail_inboxes(user_id,address,expires_at) values(auth.uid(),coalesce(prefix,left(replace(gen_random_uuid()::text,'-',''),5+floor(random()*6)::int))||'@'||p_domain,deadline) returning * into result;return result;
exception when unique_violation then if prefix is not null then raise exception 'Prefix already in use' using errcode='23505';end if;end;end loop;
raise exception 'Please retry';
end; $$;
revoke all on function public.create_temp_mail_inbox(text,text) from public,anon;grant execute on function public.create_temp_mail_inbox(text,text) to authenticated;
