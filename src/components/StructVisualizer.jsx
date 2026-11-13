import React, { useState } from 'react';
import { Box, Plus, Trash2, Code, Cpu } from 'lucide-react';

const TYPE_SIZES = {
  int: 4,
  float: 4,
  double: 8,
  char: 1,
  'char[50]': 50,
  long: 8,
  short: 2
};

export default function StructVisualizer() {
  const [structName, setStructName] = useState('Mahasiswa');
  const [useTypedef, setUseTypedef] = useState(true);
  const [fields, setFields] = useState([
    { id: '1', type: 'int', name: 'nim' },
    { id: '2', type: 'char[50]', name: 'nama' },
    { id: '3', type: 'float', name: 'ipk' }
  ]);

  const [newType, setNewType] = useState('int');
  const [newName, setNewName] = useState('');

  const handleAddField = () => {
    if (!newName.trim()) return;
    setFields([...fields, { id: Date.now().toString(), type: newType, name: newName.trim() }]);
    setNewName('');
  };

  const handleRemoveField = (id) => {
    setFields(fields.filter((f) => f.id !== id));
  };

  // Calculate total memory size
  const totalMemory = fields.reduce((acc, f) => acc + (TYPE_SIZES[f.type] || 4), 0);

  // Generate C Code
  const generatedCode = useTypedef
    ? `typedef struct {
${fields.map((f) => `    ${f.type.includes('[') ? `char ${f.name}[${f.type.match(/\d+/)[0]}]` : `${f.type} ${f.name}`};`).join('\n')}
} ${structName};

int main() {
    ${structName} m1;
    // Mengakses member struct:
    // m1.${fields[0]?.name || 'field'} = ...;
    return 0;
}`
    : `struct ${structName} {
${fields.map((f) => `    ${f.type.includes('[') ? `char ${f.name}[${f.type.match(/\d+/)[0]}]` : `${f.type} ${f.name}`};`).join('\n')}
};

int main() {
    struct ${structName} m1;
    return 0;
}`;

  return (
    <div className="visualizer-section">
      <div className="section-head">
        <Box size={24} color="var(--accent-cyan)" />
        <h2 className="section-title">Struct & Typedef Builder Visualizer</h2>
      </div>
      <p className="section-desc">
        Uji dan buat struktur `struct` dan `typedef struct` secara visual. Lihat estimasi alokasi RAM dan sintaks C yang dihasilkan secara otomatis.
      </p>

      <div className="viz-grid">
        {/* Input Controls */}
        <div className="viz-panel">
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
              Nama Struct / Tipe Data Baru:
            </label>
            <input
              type="text"
              className="form-input"
              style={{ width: '100%' }}
              value={structName}
              onChange={(e) => setStructName(e.target.value.replace(/\s+/g, ''))}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
            <input
              type="checkbox"
              id="typedef-check"
              checked={useTypedef}
              onChange={(e) => setUseTypedef(e.target.checked)}
              style={{ accentColor: 'var(--accent-cyan)', width: '16px', height: '16px' }}
            />
            <label htmlFor="typedef-check" style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--accent-cyan)', cursor: 'pointer' }}>
              Gunakan `typedef struct` (Sangat Direkomendasikan)
            </label>
          </div>

          <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem', color: '#fff' }}>
            Tambah Member/Field:
          </div>
          <div className="field-input-row">
            <select
              className="form-select"
              value={newType}
              onChange={(e) => setNewType(e.target.value)}
            >
              <option value="int">int (4 bytes)</option>
              <option value="float">float (4 bytes)</option>
              <option value="double">double (8 bytes)</option>
              <option value="char">char (1 byte)</option>
              <option value="char[50]">char[50] (50 bytes)</option>
              <option value="long">long (8 bytes)</option>
              <option value="short">short (2 bytes)</option>
            </select>
            <input
              type="text"
              className="form-input"
              placeholder="Nama Field (mis: umur, nama)"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddField()}
            />
            <button className="btn-add-field" onClick={handleAddField}>
              <Plus size={16} />
            </button>
          </div>

          <div className="fields-list">
            {fields.map((f) => (
              <div key={f.id} className="field-item">
                <div>
                  <span style={{ color: 'var(--accent-cyan)' }}>{f.type}</span>{' '}
                  <span style={{ color: '#fff', fontWeight: 600 }}>{f.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--accent-emerald)' }}>
                    {TYPE_SIZES[f.type] || 4} B
                  </span>
                  <button className="btn-del-field" onClick={() => handleRemoveField(f.id)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Generated Code & Memory Layout */}
        <div className="viz-panel">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.9rem' }}>
              <Code size={16} />
              <span>Kode C yang Dihasilkan</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--accent-emerald)', fontWeight: 700 }}>
              <Cpu size={14} />
              <span>Total Estimasi RAM: {totalMemory} Bytes</span>
            </div>
          </div>

          <div className="code-box" style={{ marginBottom: '1rem' }}>
            <pre className="code-content" style={{ maxHeight: '200px' }}>
              <code>{generatedCode}</code>
            </pre>
          </div>

          {/* Visual Memory Block */}
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
            Visualisasi Tata Letak Memori RAM (Byte Layout):
          </div>
          <div className="memory-box-grid">
            {fields.map((f) => (
              <div key={f.id} className="mem-block">
                <div className="mem-name">{f.name}</div>
                <div className="mem-type">{f.type}</div>
                <div className="mem-size">{TYPE_SIZES[f.type] || 4} Bytes</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
