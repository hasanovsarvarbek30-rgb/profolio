const express = require('express');
const cors = require('cors');
const path = require('path');
const { initDb, all, get, run } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, database: 'sqlite', timestamp: new Date().toISOString() });
});

// List projects (with optional category filter)
app.get('/api/projects', async (req, res) => {
  try {
    const category = req.query.category;
    const rows = category && category !== 'all'
      ? await all('SELECT * FROM projects WHERE category = ? ORDER BY num ASC', [category])
      : await all('SELECT * FROM projects ORDER BY num ASC');

    const projects = rows.map((r) => ({
      id: r.id,
      num: r.num,
      title: r.title,
      city: r.city,
      category: r.category,
      categoryLabel: r.category_label,
      summary: r.summary,
      description: r.description,
      highlights: JSON.parse(r.highlights_json),
      stack: JSON.parse(r.stack_json),
      domain: r.domain
    }));
    res.json({ projects });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load projects' });
  }
});

// Get saved portrait photo
app.get('/api/profile/photo', async (_req, res) => {
  try {
    const row = await get('SELECT value FROM profile_settings WHERE key = ?', ['portrait_data_url']);
    res.json({ photo: row ? row.value : null });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch portrait' });
  }
});

// Save or clear portrait photo in SQLite
app.post('/api/profile/photo', async (req, res) => {
  try {
    const { photo } = req.body || {};
    if (!photo) {
      await run('DELETE FROM profile_settings WHERE key = ?', ['portrait_data_url']);
      return res.json({ ok: true, photo: null });
    }
    await run(
      `INSERT INTO profile_settings (key, value, updated_at)
       VALUES ('portrait_data_url', ?, CURRENT_TIMESTAMP)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP`,
      [photo]
    );
    res.json({ ok: true, photo });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save portrait' });
  }
});

// Save contact inquiry to SQLite
app.post('/api/inquiries', async (req, res) => {
  try {
    const { name, email, projectType, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }
    const result = await run(
      'INSERT INTO inquiries (name, email, project_type, message) VALUES (?, ?, ?, ?)',
      [name.trim(), email.trim(), (projectType || 'General').trim(), message.trim()]
    );
    res.status(201).json({ ok: true, id: result.id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save inquiry' });
  }
});

// List saved inquiries
app.get('/api/inquiries', async (_req, res) => {
  try {
    const rows = await all('SELECT id, name, email, project_type, message, created_at FROM inquiries ORDER BY created_at DESC');
    res.json({ inquiries: rows });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
});

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Sarvarbek Portfolio running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database initialization failed:', err);
    process.exit(1);
  });
