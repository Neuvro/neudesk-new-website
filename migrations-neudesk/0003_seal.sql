-- The site's own key for what Neudesk's people ask it (@neudesk-app/forms 0.3.0), in the same database, after
-- 0001_forms.sql. What they search for, an address they look up and people they import are sealed to it in their browser,
-- so Neudesk passes on words it can't read. The site makes it by itself the first time it's asked, and gives out only the
-- public half. Until this has run, entries are read and exported as ever, and those three wait.
CREATE TABLE IF NOT EXISTS seal_key (
  id      INTEGER PRIMARY KEY CHECK (id = 1),                            -- one, made once
  address TEXT NOT NULL,                                                 -- the public half
  key     TEXT NOT NULL,                                                 -- the private half: never leaves this database but for this site's Worker
  at      INTEGER NOT NULL
);
