import React from 'react';
import { Terminal } from 'lucide-react';

export default function FormatSpecifierTable({ formatSpecifiers }) {
  return (
    <div className="visualizer-section" style={{ marginBottom: '2rem' }}>
      <div className="section-head">
        <Terminal size={22} color="var(--accent-amber)" />
        <h2 className="section-title">Tabel Format Specifier `printf` & `scanf`</h2>
      </div>
      <p className="section-desc">
        Rujukan penanda format (%d, %f, %s, %p, dll) saat membaca input atau menampilkan data di C.
      </p>

      <div className="spec-table-box">
        <table className="spec-table">
          <thead>
            <tr>
              <th>Specifier</th>
              <th>Tipe Data C</th>
              <th>Penjelasan Fungsi</th>
              <th>Contoh Penggunaan Kode</th>
            </tr>
          </thead>
          <tbody>
            {formatSpecifiers.map((item, idx) => (
              <tr key={idx}>
                <td>
                  <span className="spec-code">{item.specifier}</span>
                </td>
                <td style={{ fontWeight: 600, color: 'var(--text-main)' }}>{item.type}</td>
                <td style={{ color: 'var(--text-muted)' }}>{item.description}</td>
                <td style={{ fontFamily: 'var(--font-code)', fontSize: '0.82rem', color: 'var(--accent-cyan)' }}>
                  {item.example}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
