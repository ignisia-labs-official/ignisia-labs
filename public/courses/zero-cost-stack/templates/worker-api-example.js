// Cloudflare Worker + D1 API example for a small shared list.
// Bind the database as DB in wrangler.toml:
//
// name = "list-api"
// main = "src/index.js"
// compatibility_date = "2026-12-31"
//
// [[d1_databases]]
// binding = "DB"
// database_name = "list-db"
// database_id = "replace-with-your-d1-id"
//
// This example has no login. It uses a random owner key in a header.
// Treat that key as a bearer secret: anyone with it can read and write the list.
// For a real product, add authentication and rate limits.

const MAX_TITLE = 200;
const MAX_ITEMS = 100;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...extraHeaders,
    },
  });
}

function cleanTitle(value) {
  if (typeof value !== 'string') return null;
  const title = value.trim().replace(/\s+/g, ' ');
  if (title.length < 1 || title.length > MAX_TITLE) return null;
  return title;
}

async function readJson(request) {
  const type = request.headers.get('content-type') || '';
  if (!type.includes('application/json')) return null;
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const ownerKey = request.headers.get('x-owner-key') || '';

    // Public health check. It does not touch D1.
    if (request.method === 'GET' && url.pathname === '/api/health') {
      return json({ ok: true });
    }

    if (ownerKey.length < 16) {
      return json({ error: 'Missing or short owner key.' }, 401);
    }

    // List all lists owned by this key. The index on owner_key keeps this cheap.
    if (request.method === 'GET' && url.pathname === '/api/lists') {
      const { results } = await env.DB.prepare(
        'SELECT id, title, created_at, updated_at FROM lists WHERE owner_key = ? ORDER BY updated_at DESC LIMIT 50'
      )
        .bind(ownerKey)
        .all();
      return json({ lists: results });
    }

    // Create a list.
    if (request.method === 'POST' && url.pathname === '/api/lists') {
      const body = await readJson(request);
      const title = cleanTitle(body && body.title);
      if (!title) return json({ error: 'Title must be 1 to 200 characters.' }, 400);

      const id = crypto.randomUUID();
      await env.DB.prepare(
        'INSERT INTO lists (id, owner_key, title) VALUES (?, ?, ?)'
      )
        .bind(id, ownerKey, title)
        .run();
      return json({ id, title }, 201);
    }

    // Read one list and its active items.
    const listMatch = url.pathname.match(/^\/api\/lists\/([A-Za-z0-9-]+)$/);
    if (request.method === 'GET' && listMatch) {
      const listId = listMatch[1];
      const list = await env.DB.prepare(
        'SELECT id, title, created_at, updated_at FROM lists WHERE id = ? AND owner_key = ?'
      )
        .bind(listId, ownerKey)
        .first();
      if (!list) return json({ error: 'List not found.' }, 404);

      const { results } = await env.DB.prepare(
        'SELECT id, title, done, position FROM items WHERE list_id = ? AND deleted_at IS NULL ORDER BY position LIMIT ?'
      )
        .bind(listId, MAX_ITEMS)
        .all();
      return json({ list, items: results });
    }

    // Add an item to a list. Check ownership in the same INSERT statement.
    const itemsMatch = url.pathname.match(/^\/api\/lists\/([A-Za-z0-9-]+)\/items$/);
    if (request.method === 'POST' && itemsMatch) {
      const body = await readJson(request);
      const title = cleanTitle(body && body.title);
      if (!title) return json({ error: 'Title must be 1 to 200 characters.' }, 400);

      const listId = itemsMatch[1];
      const id = crypto.randomUUID();
      const result = await env.DB.prepare(
        `INSERT INTO items (id, list_id, title, position)
         SELECT ?, ?, ?, COALESCE((SELECT MAX(position) + 1 FROM items WHERE list_id = ?), 1)
         WHERE EXISTS (SELECT 1 FROM lists WHERE id = ? AND owner_key = ?)`
      )
        .bind(id, listId, title, listId, listId, ownerKey)
        .run();

      if (!result.meta.changes) return json({ error: 'List not found.' }, 404);
      return json({ id, list_id: listId, title, done: 0 }, 201);
    }

    return json({ error: 'Not found.' }, 404);
  },
};

// Local check after you create the database and run the schema:
//   npx wrangler d1 execute list-db --local --file=./schema.sql
//   npx wrangler dev
//   curl http://localhost:8787/api/health
// Deploy only after you set a real route and authentication:
//   npx wrangler deploy
