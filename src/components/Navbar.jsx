import React from 'react';
import { Search, Bookmark, Code2, Database, X } from 'lucide-react';

export default function Navbar({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  categories,
  bookmarkedIds,
  showOnlyBookmarks,
  setShowOnlyBookmarks,
  onOpenApiModal,
  onOpenGeneratorModal
}) {
  return (
    <header className="navbar-sticky">
      <div className="container nav-container">
        {/* Brand Logo */}
        <a href="#" className="brand" onClick={(e) => { e.preventDefault(); setActiveCategory('all'); setSearchQuery(''); setShowOnlyBookmarks(false); }}>
          <div className="brand-icon">C</div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span className="brand-title">C-Master Reference</span>
              <span className="brand-tag">v1.0 API</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              Database Elemen & Code Helper Bahasa C
            </div>
          </div>
        </a>

        {/* Global Search Bar */}
        <div className="search-box">
          <Search className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Cari kata kunci (#include, struct, typedef, scanf, malloc, %d)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-btn" onClick={() => setSearchQuery('')}>
              <X size={16} />
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="nav-actions">
          <button 
            className="btn-action btn-quiz"
            onClick={onOpenGeneratorModal}
            title="Buka Templat Kode C Siap Pakai"
          >
            <Code2 size={16} />
            <span>Code Generator</span>
          </button>

          <button 
            className="btn-action btn-bookmark-toggle"
            onClick={onOpenApiModal}
            style={{ borderColor: 'rgba(56, 189, 248, 0.3)', color: 'var(--accent-cyan)' }}
            title="Lihat Database JSON API"
          >
            <Database size={16} />
            <span>API JSON</span>
          </button>

          <button 
            className={`btn-action btn-bookmark-toggle ${showOnlyBookmarks ? 'active' : ''}`}
            onClick={() => setShowOnlyBookmarks(!showOnlyBookmarks)}
            title="Lihat Referensi Tersimpan"
          >
            <Bookmark size={16} />
            <span>Favorit ({bookmarkedIds.length})</span>
          </button>
        </div>
      </div>
    </header>
  );
}
