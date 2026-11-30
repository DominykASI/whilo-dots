-- New columns only, both with defaults the deployed Worker tolerates: its INSERT lists its columns
-- and its SELECT names them, so it never reads these. A trial row is a hosted server that the Worker
-- makes for a new account: `is_trial` marks it, `trial_ends_at` is when its free time ends.
ALTER TABLE hosted_servers ADD COLUMN is_trial INTEGER NOT NULL DEFAULT 0;
ALTER TABLE hosted_servers ADD COLUMN trial_ends_at INTEGER;
