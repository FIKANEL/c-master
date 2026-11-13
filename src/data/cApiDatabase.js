// Database Komprehensif Elemen Bahasa C (Headers, Functions, Keywords, Data Types, Preprocessors)

export const C_CATEGORIES = [
  { id: 'all', name: 'Semua Elemen', icon: 'Layers' },
  { id: 'imports', name: '#include & Header Library', icon: 'FileCode' },
  { id: 'functions', name: 'Fungsi Bawaan (Standard Functions)', icon: 'Code' },
  { id: 'io', name: 'Input & Output', icon: 'Terminal' },
  { id: 'struct', name: 'Struct, Typedef & Enum', icon: 'Box' },
  { id: 'pointers', name: 'Pointers & Memori (malloc/free)', icon: 'Cpu' },
  { id: 'types', name: 'Tipe Data & Kata Kunci', icon: 'Hash' },
  { id: 'files', name: 'File Handling (fopen, fread)', icon: 'Folder' },
  { id: 'preprocessor', name: 'Preprocessor Directives', icon: 'Zap' }
];

export const QUICK_SOLUTIONS = [
  {
    id: 'qs-input-string',
    question: 'Bagaimana cara membaca input Teks/String dari user?',
    recommendation: 'Gunakan fgets(buffer, size, stdin) agar aman dari Buffer Overflow.',
    targetId: 'func-fgets'
  },
  {
    id: 'qs-input-number',
    question: 'Bagaimana cara membaca Angka dari user?',
    recommendation: 'Gunakan scanf("%d", &variable) dengan menyertakan tanda & (address-of).',
    targetId: 'func-scanf'
  },
  {
    id: 'qs-struct-typedef',
    question: 'Apa fungsi `struct` dan `typedef`?',
    recommendation: '`struct` membuat tipe data kelompok, `typedef` membuat nama alias agar tidak perlu mengetik kata "struct" berulang kali.',
    targetId: 'kw-typedef-struct'
  },
  {
    id: 'qs-include-header',
    question: 'Untuk apa hashtag `#include` di bagian atas kode?',
    recommendation: 'Mengimpor pustaka (header file) yang berisi fungsi-fungsi standar C seperti printf, scanf, malloc, strlen.',
    targetId: 'import-stdio'
  },
  {
    id: 'qs-malloc-free',
    question: 'Bagaimana alokasi memori dinamis di C?',
    recommendation: 'Gunakan malloc() dari <stdlib.h> dan bebaskan memori dengan free().',
    targetId: 'func-malloc'
  }
];

export const C_ELEMENTS_DATABASE = [
  // --- HEADERS & IMPORTS ---
  {
    id: 'import-stdio',
    name: '<stdio.h>',
    type: 'Header File',
    category: 'imports',
    summary: 'Standard Input Output Library',
    description: 'Header wajib paling utama di C. Menyediakan fungsi dasar untuk membaca input (scanf, fgets, getchar) dan menampilkan output (printf, puts, putchar), serta penanganan file (fopen, fclose).',
    syntax: '#include <stdio.h>',
    includes: ['printf', 'scanf', 'fgets', 'puts', 'getchar', 'putchar', 'fopen', 'fclose', 'fprintf', 'fscanf'],
    example: `#include <stdio.h>

int main() {
    printf("Halo Bahasa C!\\n");
    return 0;
}`,
    tip: 'Gunakan tanda <...> untuk library standar C sistem, dan tanda kutip "file.h" untuk header lokal buatan sendiri.'
  },
  {
    id: 'import-stdlib',
    name: '<stdlib.h>',
    category: 'imports',
    type: 'Header File',
    summary: 'Standard Utility Library',
    description: 'Header untuk manajemen memori dinamis (malloc, calloc, realloc, free), kontrol proses (exit), konversi tipe data (atoi, atof), serta nomor acak (rand, srand).',
    syntax: '#include <stdlib.h>',
    includes: ['malloc', 'calloc', 'realloc', 'free', 'exit', 'atoi', 'atof', 'rand', 'srand', 'qsort'],
    example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *data = (int*) malloc(5 * sizeof(int));
    if (data == NULL) return 1;

    free(data); // Bebaskan memori
    return 0;
}`,
    tip: 'Jika menggunakan malloc() atau exit(), WAJIB sertakan #include <stdlib.h>.'
  },
  {
    id: 'import-string',
    name: '<string.h>',
    category: 'imports',
    type: 'Header File',
    summary: 'String & Memory Manipulation Library',
    description: 'Header untuk memanipulasi string (array of char) dan blok memori. Berisi fungsi hitung panjang string (strlen), salin string (strcpy), gabung string (strcat), dan pembanding (strcmp).',
    syntax: '#include <string.h>',
    includes: ['strlen', 'strcpy', 'strncpy', 'strcmp', 'strncmp', 'strcat', 'strchr', 'strstr', 'memset', 'memcpy'],
    example: `#include <stdio.h>
#include <string.h>

int main() {
    char str1[20] = "Halo ";
    char str2[] = "Dunia";
    strcat(str1, str2); // Menggabungkan string
    printf("%s (panjang: %zu)\\n", str1, strlen(str1));
    return 0;
}`,
    tip: 'Jangan membandingkan string dengan == (misal str1 == str2), karena itu membandingkan alamat RAM! Gunakan strcmp(str1, str2) == 0.'
  },
  {
    id: 'import-math',
    name: '<math.h>',
    category: 'imports',
    type: 'Header File',
    summary: 'Mathematics Function Library',
    description: 'Menyediakan fungsi perhitungan matematika seperti akar (sqrt), pangkat (pow), trigonometri (sin, cos, tan), logaritma (log), dan pembulatan (floor, ceil).',
    syntax: '#include <math.h>',
    includes: ['sqrt', 'pow', 'abs', 'fabs', 'sin', 'cos', 'tan', 'floor', 'ceil', 'round'],
    example: `#include <stdio.h>
#include <math.h>

int main() {
    double x = 16.0;
    printf("Akar dari %.0f adalah %.2f\\n", x, sqrt(x));
    printf("2 pangkat 3 adalah %.0f\\n", pow(2.0, 3.0));
    return 0;
}`,
    tip: 'Di kompilator Linux/GCC terminal, tambahkan argumen -lm saat compile: gcc program.c -o program -lm'
  },
  {
    id: 'import-stdbool',
    name: '<stdbool.h>',
    category: 'imports',
    type: 'Header File',
    summary: 'Boolean Type & Values Header',
    description: 'Header C99 yang mengenalkan tipe data `bool` serta nilai literal `true` (1) dan `false` (0).',
    syntax: '#include <stdbool.h>',
    includes: ['bool', 'true', 'false'],
    example: `#include <stdio.h>
#include <stdbool.h>

int main() {
    bool isAktif = true;
    if (isAktif) {
        printf("Sistem aktif!\\n");
    }
    return 0;
}`,
    tip: 'Tanpa header ini, Anda harus menggunakan tipe data int (0 = false, non-zero = true).'
  },
  {
    id: 'import-ctype',
    name: '<ctype.h>',
    category: 'imports',
    type: 'Header File',
    summary: 'Character Testing & Conversion Library',
    description: 'Header untuk menguji dan mengonversi karakter tunggal (misalnya memeriksa apakah huruf, angka, kapital, atau mengubah ke huruf kecil).',
    syntax: '#include <ctype.h>',
    includes: ['isalpha', 'isdigit', 'isalnum', 'isspace', 'toupper', 'tolower'],
    example: `#include <stdio.h>
#include <ctype.h>

int main() {
    char c = 'a';
    printf("Kapital: %c\\n", toupper(c)); // 'A'
    printf("Apakah angka? %s\\n", isdigit(c) ? "Ya" : "Tidak");
    return 0;
}`,
    tip: 'Sangat berguna saat validasi input keyboard dari user.'
  },

  // --- FUNCTIONS: INPUT / OUTPUT & UTILITY ---
  {
    id: 'func-printf',
    name: 'printf()',
    category: 'io',
    type: 'Standard Function',
    summary: 'Mencetak Teks Terformat ke Konsol',
    description: 'Fungsi utama dari <stdio.h> untuk menampilkan output teks ke layar konsol dengan format kustom menggunakan penanda format (%d, %f, %s, dll).',
    syntax: 'int printf(const char *format, ...);',
    example: `#include <stdio.h>

int main() {
    int umur = 20;
    float ipk = 3.85;
    char nama[] = "Ahmad";

    printf("Nama: %s\\nUmur: %d tahun\\nIPK: %.2f\\n", nama, umur, ipk);
    return 0;
}`,
    tip: 'Gunakan `%.2f` untuk membatasi angka desimal float menjadi 2 digit di belakang koma.'
  },
  {
    id: 'func-scanf',
    name: 'scanf()',
    category: 'io',
    type: 'Standard Function',
    summary: 'Membaca Input Terformat dari User',
    description: 'Fungsi untuk membaca input keyboard dari user. Perlu menyertakan simbol ampersand (&) pada variabel non-string untuk memberikan alamat memori (pointer).',
    syntax: 'int scanf(const char *format, ...);',
    example: `#include <stdio.h>

int main() {
    int umur;
    float tinggi;

    printf("Masukkan umur dan tinggi (dipisah spasi): ");
    scanf("%d %f", &umur, &tinggi); // Tanda & wajib untuk tipe primitif

    printf("Umur: %d, Tinggi: %.1f cm\\n", umur, tinggi);
    return 0;
}`,
    tip: 'PENTING: Jangan gunakan tanda & jika inputnya adalah array char (string), karena nama array sudah merupakan pointer.'
  },
  {
    id: 'func-fgets',
    name: 'fgets()',
    category: 'io',
    type: 'Standard Function',
    summary: 'Membaca Input String Kalimat Aman (Safe Input)',
    description: 'Cara terbaik dan paling aman untuk membaca string/kalimat dari user termasuk spasi. Mencegah kerentanan Buffer Overflow.',
    syntax: 'char *fgets(char *str, int n, FILE *stream);',
    example: `#include <stdio.h>
#include <string.h>

int main() {
    char namaLengkap[50];
    printf("Masukkan Nama Lengkap: ");

    // Membaca dari stdin (keyboard) maksimal 50 karakter
    fgets(namaLengkap, sizeof(namaLengkap), stdin);

    // Hapus baris baru (\\n) dari fgets
    namaLengkap[strcspn(namaLengkap, "\\n")] = 0;

    printf("Halo %s!\\n", namaLengkap);
    return 0;
}`,
    tip: 'Selalu gunakan fgets() daripada gets() (gets() telah dilarang dalam standar C modern).'
  },

  // --- STRUCT & TYPEDEF ---
  {
    id: 'kw-struct',
    name: 'struct',
    category: 'struct',
    type: 'Keyword / Composite Type',
    summary: 'Membentuk Tipe Data Majemuk / Kelompok Variabel',
    description: '`struct` adalah struktur data kustom di C yang mengelompokkan beberapa variabel ber-tipe beda ke dalam satu kesatuan objek.',
    syntax: `struct NamaStruct {
    tipe_data member1;
    tipe_data member2;
};`,
    example: `#include <stdio.h>
#include <string.h>

struct Produk {
    int id;
    char nama[30];
    double harga;
};

int main() {
    struct Produk p1;
    p1.id = 101;
    strcpy(p1.nama, "Kopi Latte");
    p1.harga = 25000.0;

    printf("Produk #%d: %s - Rp%.0f\\n", p1.id, p1.nama, p1.harga);
    return 0;
}`,
    tip: 'Akses field struct menggunakan tanda titik (.) untuk objek langsung, atau tanda panah (->) jika menggunakan pointer struct.'
  },
  {
    id: 'kw-typedef',
    name: 'typedef',
    category: 'struct',
    type: 'Keyword',
    summary: 'Membuat Nama Alias untuk Tipe Data',
    description: '`typedef` memberikan nama samaran baru untuk tipe data bawaan atau struct agar penulisan kode lebih mudah dan mudah dipahami.',
    syntax: 'typedef tipe_data_lama nama_alias_baru;',
    example: `#include <stdio.h>

typedef unsigned long ulong;
typedef int Angka;

int main() {
    ulong populasi = 270000000;
    Angka umur = 25;
    printf("Populasi: %lu, Umur: %d\\n", populasi, umur);
    return 0;
}`,
    tip: 'Sangat sering digabungkan dengan struct!'
  },
  {
    id: 'kw-typedef-struct',
    name: 'typedef struct',
    category: 'struct',
    type: 'IDIOM / Pattern',
    summary: 'Kombinasi Terbaik Membuat Tipe Data Kustom di C',
    description: 'Kombinasi `typedef` dan `struct` membuat tipe data kustom tanpa perlu mengetikkan kata `struct` lagi setiap kali mendeklarasikan variabel baru.',
    syntax: `typedef struct {
    tipe_data field1;
    tipe_data field2;
} NamaTipeBaru;`,
    example: `#include <stdio.h>

// Definisi Tipe Data Baru "Mahasiswa"
typedef struct {
    int nim;
    char nama[40];
    float ipk;
} Mahasiswa;

int main() {
    // Tanpa kata "struct"! Langsung gunakan "Mahasiswa"
    Mahasiswa mhs1 = {12345, "Budi Santoso", 3.90};

    printf("NIM: %d | Nama: %s | IPK: %.2f\\n", mhs1.nim, mhs1.nama, mhs1.ipk);
    return 0;
}`,
    tip: 'Ini adalah standar industri penulisan kode C yang bersih.'
  },
  {
    id: 'kw-enum',
    name: 'enum (Enumeration)',
    category: 'struct',
    type: 'Keyword / Custom Type',
    summary: 'Tipe Data Terbilang / Daftar Konstanta Berurutan',
    description: '`enum` membuat tipe data kustom yang nilainya berupa konstanta bernama (secara bawaan diberi nilai integer berurutan mulai dari 0).',
    syntax: `enum NamaEnum { OPSI1, OPSI2, OPSI3 };`,
    example: `#include <stdio.h>

typedef enum {
    SENIN = 1,
    SELASA,
    RABU,
    KAMIS,
    JUMAT
} Hari;

int main() {
    Hari today = SELASA;
    printf("Hari ke-%d\\n", today); // Output: 2
    return 0;
}`,
    tip: 'Enum sangat bagus untuk membuat status kode atau pilihan menu agar lebih readable.'
  },

  // --- POINTERS & MEMORY MANAGEMENT ---
  {
    id: 'func-malloc',
    name: 'malloc() & free()',
    category: 'pointers',
    type: 'Memory Allocation',
    summary: 'Alokasi & Pembebasan Memori Dinamis di Heap',
    description: '`malloc(size)` memesan blok memori di RAM Heap secara dinamis pada runtime. `free(ptr)` membebaskan memori tersebut agar tidak terjadi kebocoran memori (Memory Leak).',
    syntax: `void* malloc(size_t size);
void free(void* ptr);`,
    example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int jumlah = 5;
    // Alokasi memori untuk array 5 int
    int *arr = (int*) malloc(jumlah * sizeof(int));

    if (arr == NULL) {
        printf("Gagal alokasi RAM!\\n");
        return 1;
    }

    for (int i = 0; i < jumlah; i++) {
        arr[i] = (i + 1) * 10;
        printf("%d ", arr[i]);
    }
    printf("\\n");

    free(arr); // WAJIB bebas memori!
    arr = NULL;
    return 0;
}`,
    tip: 'Selalu periksa apakah malloc() mengembalikan NULL sebelum menggunakan pointer!'
  },
  {
    id: 'kw-pointer-ops',
    name: 'Pointer Operators (* & ->)',
    category: 'pointers',
    type: 'Operators',
    summary: 'Operator Alamat (&), Nilai (*), dan Panah Struct (->)',
    description: '`&` mengambil alamat memori variabel. `*` mengambil nilai di alamat memori (dereference). `->` mengkases anggota struct melalui pointer.',
    syntax: `int x = 10;
int *p = &x;   // Address-of &
int y = *p;    // Dereference *
ptr->field;    // Arrow operator`,
    example: `#include <stdio.h>

typedef struct {
    int x, y;
} Titik;

int main() {
    Titik t1 = {5, 10};
    Titik *ptr = &t1;

    // Akses via arrow operator
    ptr->x = 20;

    printf("Koordinat X: %d\\n", t1.x); // 20
    return 0;
}`,
    tip: '`ptr->x` adalah bentuk singkat dari `(*ptr).x`.'
  },

  // --- FILE HANDLING ---
  {
    id: 'files-fopen',
    name: 'fopen() & fclose()',
    category: 'files',
    type: 'File Handling',
    summary: 'Membuka dan Menutup File di C',
    description: '`fopen()` membuka berkas di disk dengan mode tertentu ("r" baca, "w" tulis baru, "a" tambah data). `fclose()` menutup file secara aman.',
    syntax: 'FILE *fopen(const char *filename, const char *mode);',
    example: `#include <stdio.h>

int main() {
    FILE *fptr = fopen("catatan.txt", "w"); // Mode Write
    if (fptr == NULL) {
        printf("Gagal membuka file!\\n");
        return 1;
    }

    fprintf(fptr, "Halo, ini ditulis dari Bahasa C!\\n");
    fclose(fptr); // Selalu tutup file!
    printf("File berhasil disimpan.\\n");
    return 0;
}`,
    tip: 'Selalu pastikan memanggil fclose() setelah selesai menulis atau membaca file.'
  },

  // --- PREPROCESSOR ---
  {
    id: 'prep-directives',
    name: '#define, #ifndef, #pragma',
    category: 'preprocessor',
    type: 'Preprocessor',
    summary: 'Pengarah Pra-Pemroses Sebelum Kompilasi',
    description: 'Instruksi pra-pemroses yang diproses oleh kompilator sebelum kode C dikompilasi menjadi biner. `#define` membuat makro/konstanta, `#ifndef` mencegah pengulangan include.',
    syntax: `#define MAX_SIZE 100
#ifndef HEADER_FILE_H
#define HEADER_FILE_H
// content
#endif`,
    example: `#include <stdio.h>

#define PI 3.14159
#define TAMBAH(a, b) ((a) + (b))

int main() {
    printf("Luas r=7: %.2f\\n", PI * 7 * 7);
    printf("Hasil: %d\\n", TAMBAH(5, 10));
    return 0;
}`,
    tip: 'Gunakan kurung pada ekspresi makro #define TAMBAH(a,b) ((a)+(b)) untuk menghindari kesalahan urutan operasi matematika.'
  }
];

export const FORMAT_SPECIFIERS = [
  { specifier: '%d atau %i', type: 'Integer (Signed)', description: 'Angka bulat bertanda (desimal 32-bit)', example: 'printf("%d", 42);' },
  { specifier: '%u', type: 'Unsigned Integer', description: 'Angka bulat positif saja', example: 'printf("%u", 3000000000U);' },
  { specifier: '%f', type: 'Float', description: 'Angka pecahan desimal (presisi tunggal)', example: 'printf("%.2f", 3.14159); -> 3.14' },
  { specifier: '%lf', type: 'Double', description: 'Angka pecahan desimal presisi ganda', example: 'scanf("%lf", &doubleVar);' },
  { specifier: '%c', type: 'Char', description: 'Karakter tunggal ASCII', example: 'printf("%c", \'A\');' },
  { specifier: '%s', type: 'String (char array)', description: 'Teks / Array karakter terterminasi null (\\0)', example: 'printf("%s", "Halo");' },
  { specifier: '%p', type: 'Pointer Address', description: 'Alamat memori dalam format heksadesimal', example: 'printf("%p", (void*)&var);' },
  { specifier: '%x / %X', type: 'Hexadecimal', description: 'Angka berbasis 16 (huruf kecil / besar)', example: 'printf("%X", 255); -> FF' }
];

// Mock REST API Endpoint Service (Dapat dipanggil via JSON API Viewer atau fetch lokal)
export const fetchCElementsAPI = async (category = 'all', searchQuery = '') => {
  // Simualsi respon API async
  let data = C_ELEMENTS_DATABASE;
  
  if (category !== 'all') {
    data = data.filter(item => item.category === category);
  }
  
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase();
    data = data.filter(item => 
      item.name.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      (item.includes && item.includes.some(inc => inc.toLowerCase().includes(q)))
    );
  }
  
  return {
    status: 200,
    total: data.length,
    timestamp: new Date().toISOString(),
    data: data
  };
};
