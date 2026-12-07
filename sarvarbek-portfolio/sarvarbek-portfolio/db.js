const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const DB_PATH = path.join(__dirname, 'portfolio.db');
const SCHEMA_PATH = path.join(__dirname, 'schema.sql');

const db = new sqlite3.Database(DB_PATH);

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

const SEED_PROJECTS = [
  {
    id: 'layan-hotel',
    num: '01',
    title: 'Layan Hotel Tashkent',
    city: 'TASHKENT',
    category: 'web',
    category_label: 'Java · FastAPI · Exely',
    summary: '4-language hotel booking & operations platform with live multi-currency conversion and Staff Admin CMS.',
    description: 'Built and deployed a complete hospitality platform for Layan Hotel Tashkent supporting English, Russian, Uzbek, and Chinese. Engineered to handle real-time currency conversion, room management, and direct reservations.',
    highlights: [
      '4-language localization (EN, RU, UZ, ZH) with live multi-currency rates',
      'Exely (secure.exely.com) booking engine integration',
      'Staff Admin CMS backed by Java/FastAPI, PostgreSQL (Neon/Supabase), and SQLite'
    ],
    stack: ['Java', 'FastAPI', 'PostgreSQL', 'SQLite', 'Vercel', 'Exely'],
    domain: 'layanhotel.uz'
  },
  {
    id: 'kitobpro-bookpro',
    num: '02',
    title: 'KitobPro & BookPro',
    city: 'BOOKBRIDGE',
    category: 'edtech',
    category_label: 'FastAPI · Three.js · Workers',
    summary: 'Uzbek literary reading and anti-cheat quiz platform featuring a 4-script switcher and PDF/TXT/MD reader.',
    description: 'Designed and deployed KitobPro and BookPro to power online reading challenges for BOOKBRIDGE. Includes timed micro-detail quizzes, error-spotting rounds, and character comparison challenges.',
    highlights: [
      "4-script switcher: O'zbek Lotin, Ўзбек Кирилл, Русский, and English",
      'PDF/TXT/MD reader, bulk JSON/CSV test uploads, and anti-cheat quiz timers',
      'FastAPI + SQLite and Java (KitobProServer.java) backends with Telegram Bot forwarding'
    ],
    stack: ['FastAPI', 'Java', 'SQLite', 'Three.js', 'Vercel', 'Workers'],
    domain: 'kitobhonlik.vercel.app'
  },
  {
    id: 'golden-4-years',
    num: '03',
    title: 'Golden 4 Years',
    city: 'GLOBAL EDTECH',
    category: 'edtech',
    category_label: 'Python · Java · Vercel',
    summary: 'Bilingual (UZ/EN) career and university planning platform with University Matcher and Portfolio Checklist.',
    description: 'A structured 4-stage journey helping high-school students plan university applications for Uzbekistan and global destinations using optional IELTS, CEFR, and SAT inputs.',
    highlights: [
      'University Matcher (UZB / Global / Both) and 3-option University Passport comparator',
      'Interactive Career Card builder and 7-part Portfolio Checklist',
      'Dual-packaged for local Python/Java+SQLite and Vercel serverless deployment'
    ],
    stack: ['Python', 'Java', 'SQLite', 'JavaScript', 'Vercel'],
    domain: 'Dual Local + Vercel'
  },
  {
    id: 'ultron-jarvis',
    num: '04',
    title: 'ULTRON & Jarvis AI',
    city: 'REAL-TIME AI',
    category: 'ai',
    category_label: 'WebRTC · FastAPI · SQLite',
    summary: 'Real-time AI voice assistants with LiveKit Cloud streaming, persistent SQLite memory, and an obsidian HUD.',
    description: 'Built conversational AI voice assistants combining low-latency WebRTC audio streaming with persistent SQLite memory and a custom sci-fi HUD interface.',
    highlights: [
      'Real-time voice interaction via WebRTC and LiveKit Cloud (Jarvis)',
      'Persistent memory layer built with FastAPI and SQLite (ULTRON)',
      'Custom obsidian sci-fi HUD interface in ultron_hud.html'
    ],
    stack: ['Python', 'FastAPI', 'SQLite', 'WebRTC', 'LiveKit Cloud'],
    domain: 'Voice + Memory Backend'
  },
  {
    id: 'emberfall-3d',
    num: '05',
    title: 'Emberfall & Echoes Beneath the Ash',
    city: '3D WORLDS',
    category: '3d',
    category_label: 'Three.js · Unity · Blender',
    summary: 'Low-poly open-world 3D survival game in Three.js and a 4-act post-apocalyptic survival horror in Uzbek.',
    description: 'Created two distinct 3D game worlds: Emberfall: The Three Cities (low-poly open-world survival in Three.js) and Kul ostidagi aks-sado (4-act post-apocalyptic survival horror in Uzbek).',
    highlights: [
      'Real-time 3D rendering, lighting, and terrain in Three.js',
      '4-act narrative structure and atmospheric horror pacing in Uzbek',
      'Custom 3D asset workflows using Blender and Unity'
    ],
    stack: ['Three.js', 'JavaScript', 'Unity', 'Blender'],
    domain: 'Browser & Desktop 3D'
  },
  {
    id: 'velocepro-cource',
    num: '06',
    title: 'VelocePro & cource.uz',
    city: 'ENTERPRISE',
    category: 'web',
    category_label: 'AES-256-GCM · Python · SQLite',
    summary: 'Enterprise E2EE enclave platform with Uzcard/Humo payment rails, plus the cource.uz learning prototype.',
    description: 'Engineered VelocePro with browser-side AES-256-GCM end-to-end encryption enclaves and local payment rail integrations, alongside cource.uz for coding, design, and English courses.',
    highlights: [
      'Browser AES-256-GCM E2EE enclaves and OAuth/email role routing',
      'Uzcard and Humo payment rail integration architecture',
      'cource.uz multi-subject course catalog backed by Python and SQLite'
    ],
    stack: ['JavaScript', 'Python', 'AES-256-GCM', 'SQLite'],
    domain: 'Enterprise Architecture'
  }
];

async function initDb() {
  const schema = fs.readFileSync(SCHEMA_PATH, 'utf8');
  await new Promise((resolve, reject) => {
    db.exec(schema, (err) => (err ? reject(err) : resolve()));
  });

  const existing = await get('SELECT COUNT(*) AS count FROM projects');
  if (!existing || existing.count === 0) {
    for (const p of SEED_PROJECTS) {
      await run(
        `INSERT INTO projects (id, num, title, city, category, category_label, summary, description, highlights_json, stack_json, domain)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          p.id,
          p.num,
          p.title,
          p.city,
          p.category,
          p.category_label,
          p.summary,
          p.description,
          JSON.stringify(p.highlights),
          JSON.stringify(p.stack),
          p.domain
        ]
      );
    }
  }
}

module.exports = { db, run, all, get, initDb };
