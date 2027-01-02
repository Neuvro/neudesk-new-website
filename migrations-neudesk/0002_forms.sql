-- Forms (@neudesk-app/forms): what people send, kept in the site owner's own Cloudflare account and nowhere else. In the
-- database bound as NEUDESK_DB, in the EU, beside the site link's tables (@neudesk-app/worker, sql/0003_neudesk.sql).
-- Each form as it was when someone answered it, so an old entry stays readable, and a consent's exact words stay with it.
CREATE TABLE IF NOT EXISTS form_versions (
  hash TEXT PRIMARY KEY,                                                 -- SHA-256 of the definition
  form TEXT NOT NULL,
  at   INTEGER NOT NULL,                                                 -- milliseconds, as every time here
  definition TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS form_versions_form ON form_versions (form, at);

CREATE TABLE IF NOT EXISTS entries (
  id      TEXT PRIMARY KEY,                                              -- the browser's one-time id: a second press is the same entry
  form    TEXT NOT NULL,
  version TEXT NOT NULL,
  page    TEXT NOT NULL,                                                 -- the path it was sent from
  at      INTEGER NOT NULL,
  state   TEXT NOT NULL CHECK (state IN ('new', 'read', 'done')),
  spam    TEXT CHECK (spam IS NULL OR spam IN ('trap', 'fast', 'check', 'person')),
  answers TEXT NOT NULL,                                                 -- JSON by field id. No IP address, no user agent
  words   TEXT                                                           -- the same words folded, for finding them (src/words.ts); none: read whole
);
CREATE INDEX IF NOT EXISTS entries_form ON entries (form, at);
CREATE INDEX IF NOT EXISTS entries_at ON entries (at);

-- Who is told. An address is here and in no page, no file and no repository.
CREATE TABLE IF NOT EXISTS routes (
  id      TEXT PRIMARY KEY,
  form    TEXT NOT NULL,
  address TEXT NOT NULL,
  person  TEXT,                                                          -- Neudesk's id for them on this project; null: an outside address an admin approved
  field   TEXT,                                                          -- told only when this field's answer is one of `is`
  options TEXT,
  until   INTEGER,                                                       -- a person's: past it, what is for them waits until Neudesk renews it
  at      INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS routes_form ON routes (form);

-- One thing to do about one entry for one address, tried until it is done.
CREATE TABLE IF NOT EXISTS entry_tasks (
  id    TEXT PRIMARY KEY,                                                -- the entry and the route: never two of the same
  entry TEXT NOT NULL REFERENCES entries (id) ON DELETE CASCADE,
  route TEXT NOT NULL,
  state TEXT NOT NULL CHECK (state IN ('waiting', 'held', 'done', 'failed')),
  tries INTEGER NOT NULL DEFAULT 0,
  next  INTEGER NOT NULL,
  busy  INTEGER NOT NULL DEFAULT 0,                                      -- being tried until then, so two runs never send the same
  error TEXT,                                                            -- its kind, never the service's own words
  at    INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS entry_tasks_next ON entry_tasks (state, next);
CREATE INDEX IF NOT EXISTS entry_tasks_entry ON entry_tasks (entry);
