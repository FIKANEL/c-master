import React, { useState } from 'react';
import { Bookmark, Copy, Check, Info, Code } from 'lucide-react';

export default function ReferenceCard({ item, isBookmarked, onToggleBookmark, onShowToast }) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    const textToCopy = item.example || item.syntax || item.name;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    onShowToast(`Kode "${item.name}" berhasil disalin!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="ref-card" id={item.id}>
      <div>
        {/* Card Header */}
        <div className="card-header">
          <div className="card-title-group">
            <span className="card-category-badge">{item.type || item.category}</span>
            <h3 className="card-title">{item.name}</h3>
          </div>
          <button
            className={`card-bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
            onClick={() => onToggleBookmark(item.id)}
            title={isBookmarked ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
          >
            <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Summary */}
        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-cyan)', marginBottom: '0.4rem' }}>
          {item.summary}
        </div>

        {/* Description */}
        <p className="card-description">{item.description}</p>

        {/* Included functions / tags if header */}
        {item.includes && item.includes.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.85rem' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', alignSelf: 'center' }}>Fungsi terkait:</span>
            {item.includes.map((fn) => (
              <span 
                key={fn} 
                style={{ 
                  fontSize: '0.72rem', 
                  fontFamily: 'var(--font-code)', 
                  background: 'rgba(99, 102, 241, 0.15)', 
                  color: 'var(--accent-blue)', 
                  padding: '0.1rem 0.4rem', 
                  borderRadius: '4px',
                  border: '1px solid rgba(99, 102, 241, 0.3)'
                }}
              >
                {fn}
              </span>
            ))}
          </div>
        )}

        {/* Code Box */}
        {(item.example || item.code) && (
          <div className="code-box">
            <div className="code-box-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Code size={14} color="var(--accent-cyan)" />
                <span>Contoh Penggunaan (C Code)</span>
              </div>
              <button className="code-copy-btn" onClick={handleCopyCode}>
                {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                <span>{copied ? 'Tersalin' : 'Copy'}</span>
              </button>
            </div>
            <pre className="code-content">
              <code>{item.example || item.code}</code>
            </pre>
          </div>
        )}
      </div>

      {/* Tip Box */}
      {item.tip && (
        <div className="tip-box">
          <div className="tip-title" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
            <Info size={14} />
            <span>Tips & Perangkap Umum:</span>
          </div>
          <div>{item.tip}</div>
        </div>
      )}
    </div>
  );
}
