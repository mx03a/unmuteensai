CREATE TABLE IF NOT EXISTS usage_counters (
  user_id TEXT PRIMARY KEY NOT NULL,
  replies_day TEXT NOT NULL,
  ai_replies INTEGER NOT NULL DEFAULT 0 CHECK (ai_replies >= 0),
  photos_week TEXT NOT NULL,
  photo_uploads INTEGER NOT NULL DEFAULT 0 CHECK (photo_uploads >= 0)
);
