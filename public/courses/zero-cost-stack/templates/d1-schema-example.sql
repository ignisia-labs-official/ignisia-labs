-- D1 schema example: a small shared list or booking request table.
-- Read every WHERE clause with row reads in mind. A query on an unindexed
-- column scans the table and counts every scanned row as a row read.
-- Source for D1 limits and billing metrics:
-- https://developers.cloudflare.com/d1/platform/limits/
-- https://developers.cloudflare.com/d1/platform/pricing/

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS lists (
  id TEXT PRIMARY KEY,
  owner_key TEXT NOT NULL,           -- random public key, not an email address
  title TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE IF NOT EXISTS items (
  id TEXT PRIMARY KEY,
  list_id TEXT NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  done INTEGER NOT NULL DEFAULT 0 CHECK (done IN (0, 1)),
  position INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  deleted_at TEXT
);

-- Index the columns you filter or sort by. Each index adds a write when its
-- columns change, but it cuts rows read for lookups and lists.
CREATE INDEX IF NOT EXISTS idx_items_list_active
  ON items (list_id, deleted_at, position);

CREATE INDEX IF NOT EXISTS idx_lists_owner
  ON lists (owner_key);

-- A small seed row for local testing only. Remove it before production.
INSERT OR IGNORE INTO lists (id, owner_key, title)
VALUES ('demo-list', 'demo-owner-key-not-secret', 'Weeknight dinners');

INSERT OR IGNORE INTO items (id, list_id, title, position)
VALUES
  ('demo-item-1', 'demo-list', 'Lentil tray bake', 1),
  ('demo-item-2', 'demo-list', 'Egg fried rice', 2);

-- Useful checks while developing:
-- 1. Confirm the index is used. Look for "USING INDEX" in the output.
-- EXPLAIN QUERY PLAN
-- SELECT id, title, done FROM items
-- WHERE list_id = 'demo-list' AND deleted_at IS NULL
-- ORDER BY position;
--
-- 2. Count active items for one list.
-- SELECT COUNT(*) AS active_items FROM items
-- WHERE list_id = 'demo-list' AND deleted_at IS NULL;
--
-- 3. Soft delete one item. This writes the row and any changed index entries.
-- UPDATE items SET deleted_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
-- WHERE id = 'demo-item-1' AND list_id = 'demo-list';
--
-- Remember: SELECT * on a 5,000 row table counts 5,000 rows read even if the
-- response only needs two columns. Select only what the page uses.
