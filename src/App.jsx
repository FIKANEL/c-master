import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import QuickFinder from './components/QuickFinder';
import ReferenceCard from './components/ReferenceCard';
import StructVisualizer from './components/StructVisualizer';
import FormatSpecifierTable from './components/FormatSpecifierTable';
import CSnippetGenerator from './components/CSnippetGenerator';
import ApiViewerModal from './components/ApiViewerModal';

import {
  C_CATEGORIES,
  QUICK_SOLUTIONS,
  C_ELEMENTS_DATABASE,
  FORMAT_SPECIFIERS
} from './data/cApiDatabase';

import { Layers, FileCode, Code, Terminal, Box, Cpu, Hash, Folder, Zap, Search, Bookmark, Server } from 'lucide-react';

const ICON_MAP = {
  Layers,
  FileCode,
  Code,
  Terminal,
  Box,
  Cpu,
  Hash,
  Folder,
  Zap
};

const API_BASE_URL = 'http://127.0.0.1:5000/api';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showOnlyBookmarks, setShowOnlyBookmarks] = useState(false);
  
  // Data fetched live from Node.js Express API
  const [elements, setElements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiConnected, setApiConnected] = useState(false);

  // Bookmarks saved in localStorage
  const [bookmarkedIds, setBookmarkedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('c_master_bookmarks');
      return saved ? JSON.parse(saved) : ['import-stdio', 'kw-typedef-struct', 'func-fgets'];
    } catch (e) {
      return ['import-stdio', 'kw-typedef-struct', 'func-fgets'];
    }
  });

  // Modal States
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState('');

  // Fetch data live from Node.js Express API Server
  useEffect(() => {
    const fetchFromNodeApi = async () => {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (activeCategory !== 'all') queryParams.append('category', activeCategory);
        if (searchQuery.trim() !== '') queryParams.append('search', searchQuery.trim());

        const res = await fetch(`${API_BASE_URL}/c-elements?${queryParams.toString()}`);
        if (res.ok) {
          const json = await res.json();
          setElements(json.data || []);
          setApiConnected(true);
        } else {
          throw new Error('API Response not OK');
        }
      } catch (err) {
        console.warn('Backend Node.js API unreachable, falling back to client database:', err.message);
        setApiConnected(false);
        // Fallback to local database array
        let fallback = [...C_ELEMENTS_DATABASE];
        if (activeCategory !== 'all') fallback = fallback.filter((i) => i.category === activeCategory);
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          fallback = fallback.filter(
            (i) =>
              i.name.toLowerCase().includes(q) ||
              i.summary.toLowerCase().includes(q) ||
              i.description.toLowerCase().includes(q) ||
              (i.includes && i.includes.some((inc) => inc.toLowerCase().includes(q)))
          );
        }
        setElements(fallback);
      } finally {
        setLoading(false);
      }
    };

    fetchFromNodeApi();
  }, [activeCategory, searchQuery]);

  useEffect(() => {
    try {
      localStorage.setItem('c_master_bookmarks', JSON.stringify(bookmarkedIds));
    } catch (e) {
      // Ignore
    }
  }, [bookmarkedIds]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleToggleBookmark = (id) => {
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter((bId) => bId !== id));
      showToast('Item dihapus dari favorit.');
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
      showToast('Item disimpan ke favorit!');
    }
  };

  const handleSelectSolution = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.style.border = '2px solid var(--accent-cyan)';
      setTimeout(() => {
        el.style.border = '1px solid var(--border-card)';
      }, 2500);
    } else {
      setActiveCategory('all');
      setSearchQuery('');
      setShowOnlyBookmarks(false);
      setTimeout(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 400);
    }
  };

  // Filter Bookmarks client side if active
  const displayedElements = showOnlyBookmarks
    ? elements.filter((item) => bookmarkedIds.includes(item.id))
    : elements;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Sticky Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        categories={C_CATEGORIES}
        bookmarkedIds={bookmarkedIds}
        showOnlyBookmarks={showOnlyBookmarks}
        setShowOnlyBookmarks={setShowOnlyBookmarks}
        onOpenApiModal={() => setIsApiModalOpen(true)}
        onOpenGeneratorModal={() => setIsGeneratorOpen(true)}
      />

      <main className="container" style={{ flex: 1 }}>
        {/* Node.js API Connection Status Indicator */}
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            background: apiConnected ? 'rgba(52, 211, 153, 0.1)' : 'rgba(251, 113, 133, 0.1)', 
            border: `1px solid ${apiConnected ? 'rgba(52, 211, 153, 0.3)' : 'rgba(251, 113, 133, 0.3)'}`,
            borderRadius: '10px',
            padding: '0.6rem 1rem',
            marginTop: '1rem',
            fontSize: '0.85rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Server size={18} color={apiConnected ? 'var(--accent-emerald)' : 'var(--accent-rose)'} />
            <span style={{ fontWeight: 600, color: '#fff' }}>
              Node.js Express Backend API:
            </span>
            <span style={{ color: apiConnected ? 'var(--accent-emerald)' : 'var(--accent-rose)', fontWeight: 700 }}>
              {apiConnected ? 'Terhubung (http://127.0.0.1:5000/api/c-elements)' : 'Mode Lokal / Offilne'}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: apiConnected ? 'var(--accent-emerald)' : 'var(--accent-rose)', boxShadow: apiConnected ? '0 0 8px var(--accent-emerald)' : 'none' }}></div>
            <span>{apiConnected ? 'Live Connection Active' : 'Fallback DB'}</span>
          </div>
        </div>

        {/* Hero Banner */}
        <section className="hero-section">
          <h1 className="hero-title">
            Referensi & Code Helper <span>Bahasa C</span>
          </h1>
          <p className="hero-desc">
            Temukan penggunaan `#include`, `struct`, `typedef`, `scanf`, `printf`, `fgets`, `malloc`, dan elemen Bahasa C lainnya secara instan dengan contoh kode siap pakai yang terhubung ke Backend Node.js API.
          </p>
        </section>

        {/* Quick Problem Solver ("Saya Ingin...") */}
        <QuickFinder
          quickSolutions={QUICK_SOLUTIONS}
          onSelectSolution={handleSelectSolution}
        />

        {/* Category Chips Selector */}
        <div className="category-bar">
          {C_CATEGORIES.map((cat) => {
            const IconComponent = ICON_MAP[cat.icon] || Layers;
            const isActive = activeCategory === cat.id && !showOnlyBookmarks;
            return (
              <button
                key={cat.id}
                className={`cat-chip ${isActive ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setShowOnlyBookmarks(false);
                }}
              >
                <IconComponent size={16} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Struct & Typedef Builder */}
        {(activeCategory === 'all' || activeCategory === 'struct') && !showOnlyBookmarks && !searchQuery && (
          <StructVisualizer />
        )}

        {/* Format Specifiers Reference Table */}
        {(activeCategory === 'all' || activeCategory === 'io') && !showOnlyBookmarks && !searchQuery && (
          <FormatSpecifierTable formatSpecifiers={FORMAT_SPECIFIERS} />
        )}

        {/* Section Heading */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '2rem 0 1.25rem 0' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {showOnlyBookmarks ? <Bookmark size={20} color="var(--accent-amber)" /> : <Code size={20} color="var(--accent-cyan)" />}
            <span>{showOnlyBookmarks ? 'Referensi Favorit Tersimpan' : 'Katalog Elemen & Pustaka C (Live API)'}</span>
          </h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Menampilkan {displayedElements.length} elemen
          </span>
        </div>

        {/* Reference Cards Grid */}
        <div className="cards-grid">
          {loading ? (
            <div className="empty-state">
              <p>Memuat data elemen C dari Backend Node.js API...</p>
            </div>
          ) : displayedElements.length > 0 ? (
            displayedElements.map((item) => (
              <ReferenceCard
                key={item.id}
                item={item}
                isBookmarked={bookmarkedIds.includes(item.id)}
                onToggleBookmark={handleToggleBookmark}
                onShowToast={showToast}
              />
            ))
          ) : (
            <div className="empty-state">
              <Search size={48} color="var(--text-dim)" style={{ marginBottom: '1rem' }} />
              <h3>Elemen tidak ditemukan</h3>
              <p style={{ fontSize: '0.9rem', marginTop: '0.4rem' }}>
                Coba gunakan kata kunci lain seperti "input", "struct", "typedef", "include", "pointer", atau reset pencarian Anda.
              </p>
              <button
                className="btn-action btn-quiz"
                style={{ marginTop: '1.5rem' }}
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                  setShowOnlyBookmarks(false);
                }}
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border-card)', background: 'rgba(9, 13, 22, 0.95)', padding: '1.5rem 0', textAlign: 'center' }}>
        <div className="container" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <p>C-Master Reference & Code Helper &copy; 2026 — Express Node.js Backend API (127.0.0.1:5000).</p>
        </div>
      </footer>

      {/* Code Generator Modal */}
      <CSnippetGenerator
        isOpen={isGeneratorOpen}
        onClose={() => setIsGeneratorOpen(false)}
        onShowToast={showToast}
      />

      {/* JSON API Modal */}
      <ApiViewerModal
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
        onShowToast={showToast}
      />

      {/* Toast Notification */}
      {toastMessage && <div className="toast-notification">{toastMessage}</div>}
    </div>
  );
}
