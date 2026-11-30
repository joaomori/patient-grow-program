## Database compatibility
- Keep authorization roles exclusively in `public.user_roles` so editable profile metadata cannot grant privileges.
- `admin_delete_affiliate` validates caller and target roles, removes only affiliate membership and its role, and preserves the auth account so `ensure_my_affiliate` can recreate membership.
- Anonymous affiliate access is limited to `id`, `referral_code`, and `is_active` for active records so public referral lookup does not expose private affiliate or profile columns.
- Use the database migration tool for schema changes and keep authenticated/service-role grants beside each new public table so Data API access matches RLS.
- Database API regression tests use only the existing public project configuration and non-mutating requests so they do not alter patient data.