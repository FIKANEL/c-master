import React, { useState, useEffect } from 'react';
import { Database, Copy, Check, Download, X, Terminal, Filter, RefreshCw } from 'lucide-react';

export default function ApiViewerModal({ isOpen, onClose, onShowToast }) {
  const [selectedCat, setSelectedCat] = useState('all');
  const [apiData, setApiData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const fetchJsonFromNodeServer = async () => {
      setLoading(true);
      try {
        const url = selectedCat === 'all'
          ? 'http://127.0.0.1:5000/api/c-elements'
          : `http://127.0.0.1:5000/api/c-elements?category=${selectedCat}`;
        
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          setApiData(data);
        } else {
          throw new Error('API server returned error');
        }
      } catch (err) {
        console.error('API Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchJsonFromNodeServer();
  }, [isOpen, selectedCat]);

  if (!isOpen) return null;

  const jsonPayload = apiData ? JSON.stringify(apiData, null, 2) : 'Loading data from Node.js Express API...';

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonPayload);
    setCopied(true);
    onShowToast("Payload JSON API berhasil disalin!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonPayload], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `c_elements_node_api_${selectedCat}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onShowToast("File JSON berhasil diunduh!");
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '850px' }} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Database size={24} color="var(--accent-cyan)" />
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>Node.js Express REST API JSON Server</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Live Response Feed dari Backend Node Server (http://127.0.0.1:5000/api/c-elements)
              </p>
            </div>
          </div>
          <button className="clear-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Category Filter for API */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
            <Filter size={16} />
            <span>Filter API Query:</span>
          </div>
          {['all', 'imports', 'functions', 'io', 'struct', 'pointers', 'files'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCat(cat)}
              style={{
                background: selectedCat === cat ? 'var(--accent-cyan)' : 'rgba(30, 41, 59, 0.6)',
                color: selectedCat === cat ? '#0f172a' : 'var(--text-main)',
                border: '1px solid var(--border-card)',
                padding: '0.3rem 0.75rem',
                borderRadius: '6px',
                fontSize: '0.78rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {cat === 'all' ? 'Semua' : cat}
            </button>
          ))}
        </div>

        {/* Curl / Fetch Usage Example */}
        <div style={{ background: '#050811', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '8px', padding: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--accent-amber)', fontWeight: 600, marginBottom: '0.3rem' }}>
            <Terminal size={14} />
            <span>Live Node.js Express API Endpoint (cURL / Fetch):</span>
          </div>
          <code style={{ fontFamily: 'var(--font-code)', fontSize: '0.78rem', color: '#e2e8f0' }}>
            {`curl -X GET "http://127.0.0.1:5000/api/c-elements${selectedCat !== 'all' ? `?category=${selectedCat}` : ''}"`}
          </code>
        </div>

        {/* JSON Preview Window */}
        <div className="code-box" style={{ marginBottom: '1.25rem' }}>
          <div className="code-box-header">
            <span>
              {loading ? 'Memuat data dari http://127.0.0.1:5000...' : `HTTP 200 OK (${apiData?.count || 0} Records)`}
            </span>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button className="code-copy-btn" onClick={handleCopyJson}>
                {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
                <span>{copied ? 'Tersalin' : 'Copy JSON'}</span>
              </button>
            </div>
          </div>
          <pre className="code-content" style={{ maxHeight: '300px' }}>
            <code>{jsonPayload}</code>
          </pre>
        </div>

        {/* Modal Action Controls */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button className="btn-action btn-bookmark-toggle" onClick={onClose}>
            Tutup
          </button>
          <button className="btn-action btn-bookmark-toggle" onClick={handleDownloadJson} style={{ borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' }}>
            <Download size={16} />
            <span>Unduh File JSON</span>
          </button>
          <button className="btn-action btn-quiz" onClick={handleCopyJson}>
            <Copy size={16} />
            <span>Salin Response JSON</span>
          </button>
        </div>
      </div>
    </div>
  );
}
