ALTER TABLE Games ADD COLUMN language TEXT NOT NULL DEFAULT 'zh';
CREATE INDEX IF NOT EXISTS games_language_idx ON Games(language);
