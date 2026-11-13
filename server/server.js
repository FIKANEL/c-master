import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const HOST = '127.0.0.1';

// Middlewares
app.use(cors({ origin: true }));
app.use(express.json());

// Load Database
const dbPath = path.join(__dirname, 'db', 'cDatabase.json');
let cDatabase = [];

try {
  const rawData = fs.readFileSync(dbPath, 'utf8');
  cDatabase = JSON.parse(rawData);
  console.log(`[Database Loaded] ${cDatabase.length} C language elements loaded successfully.`);
} catch (err) {
  console.error('[Database Error] Gagal membaca database C:', err.message);
}

// 1. Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'C-Master Node.js Express Backend API',
    version: '1.0.0',
    uptime: `${Math.floor(process.uptime())}s`,
    total_records: cDatabase.length,
    timestamp: new Date().toISOString()
  });
});

// 2. Main API Endpoint: GET /api/c-elements
app.get('/api/c-elements', (req, res) => {
  const { category, search, id } = req.query;
  let results = [...cDatabase];

  if (id) {
    results = results.filter(item => item.id === id);
  }

  if (category && category !== 'all') {
    results = results.filter(item => item.category === category);
  }

  if (search && typeof search === 'string' && search.trim() !== '') {
    const q = search.trim().toLowerCase();
    results = results.filter(item => {
      const matchName = item.name.toLowerCase().includes(q);
      const matchSummary = item.summary ? item.summary.toLowerCase().includes(q) : false;
      const matchDesc = item.description ? item.description.toLowerCase().includes(q) : false;
      const matchIncludes = item.includes && item.includes.some(inc => inc.toLowerCase().includes(q));
      return matchName || matchSummary || matchDesc || matchIncludes;
    });
  }

  res.json({
    status: 200,
    message: 'Success fetching C elements database',
    count: results.length,
    total_database_records: cDatabase.length,
    query: { category: category || 'all', search: search || '' },
    timestamp: new Date().toISOString(),
    data: results
  });
});

// 3. Single Item Endpoint: GET /api/c-elements/:id
app.get('/api/c-elements/:id', (req, res) => {
  const item = cDatabase.find(el => el.id === req.params.id);
  if (!item) {
    return res.status(404).json({ status: 404, error: 'Element not found' });
  }
  res.json({ status: 200, data: item });
});

// 4. Categories Stats Endpoint: GET /api/c-categories
app.get('/api/c-categories', (req, res) => {
  const categoryCounts = {};
  cDatabase.forEach(item => {
    categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
  });

  res.json({
    status: 200,
    categories: [
      { id: 'all', name: 'Semua Elemen', count: cDatabase.length },
      { id: 'imports', name: '#include & Header Library', count: categoryCounts['imports'] || 0 },
      { id: 'functions', name: 'Fungsi Bawaan', count: categoryCounts['functions'] || 0 },
      { id: 'io', name: 'Input & Output', count: categoryCounts['io'] || 0 },
      { id: 'struct', name: 'Struct & Typedef', count: categoryCounts['struct'] || 0 },
      { id: 'pointers', name: 'Pointers & Memori', count: categoryCounts['pointers'] || 0 },
      { id: 'files', name: 'File Handling', count: categoryCounts['files'] || 0 },
      { id: 'preprocessor', name: 'Preprocessor', count: categoryCounts['preprocessor'] || 0 }
    ]
  });
});

// Start Server
app.listen(PORT, HOST, () => {
  console.log(`=======================================================`);
  console.log(`🚀 C-Master Node.js REST API Server Running!`);
  console.log(`👉 Endpoint Base: http://${HOST}:${PORT}/api/c-elements`);
  console.log(`👉 Health Check : http://${HOST}:${PORT}/api/health`);
  console.log(`=======================================================`);
});
