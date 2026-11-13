import React, { useState } from 'react';
import { Code2, Copy, Check, X, FileText, Cpu, Box, Terminal, Folder } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'boilerplate',
    name: 'C Main Skeleton Boilerplate',
    icon: FileText,
    desc: 'Kerangka dasar program C dengan #include dasar dan struktur main().',
    generate: () => `#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

int main() {
    // Tulis kode program Anda di sini
    printf("Program Bahasa C siap dijalankan!\\n");
    
    return 0;
}`
  },
  {
    id: 'safe-input',
    name: 'Safe User Input Reader (String & Angka)',
    icon: Terminal,
    desc: 'Pembacaan input aman menggunakan fgets() untuk string dan sscanf() untuk angka.',
    generate: (params) => `#include <stdio.h>
#include <string.h>
#include <stdlib.h>

int main() {
    char buffer[100];
    char ${params.varName || 'nama'}[50];
    int ${params.intName || 'umur'};

    // 1. Membaca String Aman (termasuk spasi)
    printf("Masukkan Nama: ");
    if (fgets(${params.varName || 'nama'}, sizeof(${params.varName || 'nama'}), stdin) != NULL) {
        // Hapus newline (\\n) di akhir string
        ${params.varName || 'nama'}[strcspn(${params.varName || 'nama'}, "\\n")] = 0;
    }

    // 2. Membaca Angka dengan Buffer
    printf("Masukkan Umur: ");
    if (fgets(buffer, sizeof(buffer), stdin) != NULL) {
        sscanf(buffer, "%d", &${params.intName || 'umur'});
    }

    printf("\\nHasil Input:\\nNama: %s\\nUmur: %d tahun\\n", ${params.varName || 'nama'}, ${params.intName || 'umur'});
    return 0;
}`
  },
  {
    id: 'typedef-struct',
    name: 'Typedef Struct Data Model',
    icon: Box,
    desc: 'Struktur data kustom menggunakan typedef struct beserta fungsi pencetak.',
    generate: (params) => `#include <stdio.h>
#include <string.h>

// Definisi Model Data dengan typedef struct
typedef struct {
    int id;
    char ${params.fieldName || 'nama'}[50];
    double ${params.valName || 'harga'};
} ${params.structName || 'Barang'};

// Fungsi pembantu untuk menampilkan data
void cetak${params.structName || 'Barang'}(${params.structName || 'Barang'} obj) {
    printf("ID: %d | Nama: %s | Nilai: %.2f\\n", obj.id, obj.${params.fieldName || 'nama'}, obj.${params.valName || 'harga'});
}

int main() {
    ${params.structName || 'Barang'} item1 = {101, "Produk A", 15000.0};
    cetak${params.structName || 'Barang'}(item1);
    
    return 0;
}`
  },
  {
    id: 'dynamic-array',
    name: 'Dynamic Array Allocation (malloc & free)',
    icon: Cpu,
    desc: 'Alokasi memori dinamis di RAM Heap dengan alokasi, verifikasi NULL, dan pembebasan memori.',
    generate: (params) => `#include <stdio.h>
#include <stdlib.h>

int main() {
    int jumlah = ${params.size || 5};
    
    // Alokasi memori dinamis untuk array
    int *arr = (int*) malloc(jumlah * sizeof(int));
    
    // Validasi apakah alokasi berhasil
    if (arr == NULL) {
        fprintf(stderr, "Error: Memori RAM tidak mencukupi!\\n");
        return 1;
    }

    // Mengisi dan menggunakan array
    for (int i = 0; i < jumlah; i++) {
        arr[i] = (i + 1) * 10;
        printf("Elemen ke-%d: %d\\n", i, arr[i]);
    }

    // Bebaskan memori Heap (WAJIB)
    free(arr);
    arr = NULL;
    
    return 0;
}`
  },
  {
    id: 'file-io',
    name: 'File Read / Write Template (fopen)',
    icon: Folder,
    desc: 'Templat membuka, menulis, dan membaca file teks secara aman.',
    generate: (params) => `#include <stdio.h>
#include <stdlib.h>

int main() {
    const char *filename = "${params.fileName || 'data.txt'}";

    // 1. Menulis ke File
    FILE *fout = fopen(filename, "w");
    if (fout == NULL) {
        perror("Gagal membuat file");
        return 1;
    }
    fprintf(fout, "Baris 1: Catatan Kode C\\nBaris 2: Sukses tersimpan\\n");
    fclose(fout);

    // 2. Membaca dari File
    FILE *fin = fopen(filename, "r");
    if (fin == NULL) {
        perror("Gagal membaca file");
        return 1;
    }

    char buffer[256];
    printf("=== Isi File %s ===\\n", filename);
    while (fgets(buffer, sizeof(buffer), fin) != NULL) {
        printf("%s", buffer);
    }
    fclose(fin);

    return 0;
}`
  }
];

export default function CSnippetGenerator({ isOpen, onClose, onShowToast }) {
  const [selectedTemplateId, setSelectedTemplateId] = useState('safe-input');
  const [copied, setCopied] = useState(false);
  const [params, setParams] = useState({
    varName: 'namaUser',
    intName: 'umurUser',
    structName: 'Mahasiswa',
    fieldName: 'namaLengkap',
    valName: 'ipk',
    size: '5',
    fileName: 'data_c.txt'
  });

  if (!isOpen) return null;

  const currentTemplate = TEMPLATES.find((t) => t.id === selectedTemplateId) || TEMPLATES[0];
  const generatedCode = currentTemplate.generate(params);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    onShowToast(`Templat "${currentTemplate.name}" berhasil disalin ke clipboard!`);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '850px' }} onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Code2 size={24} color="var(--accent-cyan)" />
            <div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>C Code Snippet Generator</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                Hasilkan templat kode C bersih & aman secara instan untuk disalin ke editor Anda.
              </p>
            </div>
          </div>
          <button className="clear-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Template Selector Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '0.6rem', marginBottom: '1.25rem' }}>
          {TEMPLATES.map((t) => {
            const Icon = t.icon;
            const isSel = t.id === selectedTemplateId;
            return (
              <button
                key={t.id}
                onClick={() => setSelectedTemplateId(t.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '10px',
                  background: isSel ? 'rgba(56, 189, 248, 0.15)' : 'rgba(30, 41, 59, 0.5)',
                  border: isSel ? '1px solid var(--accent-cyan)' : '1px solid var(--border-card)',
                  color: isSel ? 'var(--accent-cyan)' : 'var(--text-main)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                  fontWeight: 600
                }}
              >
                <Icon size={18} />
                <span>{t.name}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Parameter Options */}
        <div style={{ background: 'rgba(15, 23, 42, 0.7)', border: '1px solid var(--border-card)', borderRadius: '10px', padding: '0.85rem', marginBottom: '1rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>
            Parameter Kustomisasi Templat:
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {selectedTemplateId === 'safe-input' && (
              <>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Nama variabel string"
                  value={params.varName}
                  onChange={(e) => setParams({ ...params, varName: e.target.value })}
                />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Nama variabel angka"
                  value={params.intName}
                  onChange={(e) => setParams({ ...params, intName: e.target.value })}
                />
              </>
            )}
            {selectedTemplateId === 'typedef-struct' && (
              <>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Nama Struct (misal: Mahasiswa)"
                  value={params.structName}
                  onChange={(e) => setParams({ ...params, structName: e.target.value })}
                />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Nama Field String"
                  value={params.fieldName}
                  onChange={(e) => setParams({ ...params, fieldName: e.target.value })}
                />
              </>
            )}
            {selectedTemplateId === 'dynamic-array' && (
              <input
                type="number"
                className="form-input"
                placeholder="Ukuran Array (misal: 10)"
                value={params.size}
                onChange={(e) => setParams({ ...params, size: e.target.value })}
              />
            )}
            {selectedTemplateId === 'file-io' && (
              <input
                type="text"
                className="form-input"
                placeholder="Nama File (misal: data.txt)"
                value={params.fileName}
                onChange={(e) => setParams({ ...params, fileName: e.target.value })}
              />
            )}
          </div>
        </div>

        {/* Code Output Box */}
        <div className="code-box" style={{ marginBottom: '1.25rem' }}>
          <div className="code-box-header">
            <span>Generated C Code ({currentTemplate.name})</span>
            <button className="code-copy-btn" onClick={handleCopy}>
              {copied ? <Check size={14} color="var(--accent-emerald)" /> : <Copy size={14} />}
              <span>{copied ? 'Tersalin!' : 'Copy Code'}</span>
            </button>
          </div>
          <pre className="code-content" style={{ maxHeight: '280px' }}>
            <code>{generatedCode}</code>
          </pre>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button className="btn-action btn-bookmark-toggle" onClick={onClose}>
            Tutup
          </button>
          <button className="btn-action btn-quiz" onClick={handleCopy}>
            <Copy size={16} />
            <span>Salin Kode Ke Clipboard</span>
          </button>
        </div>
      </div>
    </div>
  );
}
