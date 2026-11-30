-- New tables only. The Worker that runs before this deploy does not read them.
-- The prepaid credit balance of each account, in credits. A paid credits Checkout grants its pack
-- once, keyed by the Stripe session id in credit_purchases, so a repeated webhook cannot grant twice.
CREATE TABLE IF NOT EXISTS account_credits (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  balance INTEGER NOT NULL DEFAULT 0 CHECK(balance >= 0),
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS credit_purchases (
  stripe_session_id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pack TEXT NOT NULL,
  credits INTEGER NOT NULL CHECK(credits > 0),
  amount INTEGER,
  currency TEXT,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS credit_purchases_user ON credit_purchases(user_id, created_at DESC);
