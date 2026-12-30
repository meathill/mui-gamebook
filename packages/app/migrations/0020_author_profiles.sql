-- 只为有作品或主动保存资料的账号分配永久公开短码。
CREATE TABLE AuthorProfiles (
  user_id TEXT PRIMARY KEY NOT NULL REFERENCES user(id) ON DELETE CASCADE,
  code TEXT NOT NULL UNIQUE DEFAULT (lower(hex(randomblob(6)))),
  pen_name TEXT NOT NULL DEFAULT '',
  avatar TEXT,
  bio TEXT NOT NULL DEFAULT '',
  links TEXT NOT NULL DEFAULT '[]'
);

INSERT INTO AuthorProfiles(user_id)
SELECT DISTINCT g.owner_id FROM Games g JOIN user u ON u.id = g.owner_id;

CREATE TRIGGER author_profile_on_creation AFTER INSERT ON Games
WHEN NEW.owner_id IS NOT NULL
BEGIN
  INSERT INTO AuthorProfiles(user_id) VALUES (NEW.owner_id) ON CONFLICT(user_id) DO NOTHING;
END;

CREATE TRIGGER author_profile_on_transfer AFTER UPDATE OF owner_id ON Games
WHEN NEW.owner_id IS NOT NULL AND NEW.owner_id IS NOT OLD.owner_id
BEGIN
  INSERT INTO AuthorProfiles(user_id) VALUES (NEW.owner_id) ON CONFLICT(user_id) DO NOTHING;
END;
