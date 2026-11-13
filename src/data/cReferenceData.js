export const C_CATEGORIES = [
  { id: 'all', name: 'Semua Elemen', icon: 'Layers' },
  { id: 'imports', name: '#include & Header', icon: 'FileCode' },
  { id: 'io', name: 'Input & Output', icon: 'Terminal' },
  { id: 'struct', name: 'Struct & Typedef', icon: 'Box' },
  { id: 'pointers', name: 'Pointers & Memori', icon: 'Cpu' },
  { id: 'types', name: 'Tipe Data Dasar', icon: 'Hash' },
  { id: 'flow', name: 'Control Flow', icon: 'GitBranch' },
  { id: 'files', name: 'File Handling', icon: 'Folder' },
  { id: 'preprocessor', name: 'Preprocessor Directives', icon: 'Zap' }
];

export const QUICK_SOLUTIONS = [
  {
    id: 'qs-input-string',
    question: 'Bagaimana cara membaca input Teks/String dari user?',
    recommendation: 'Gunakan fgets(buffer, size, stdin) agar aman dari Buffer Overflow.',
    targetId: 'io-fgets'
  },
  {
    id: 'qs-input-number',
    question: 'Bagaimana cara membaca Angka dari user?',
    recommendation: 'Gunakan scanf("%d", &variable) dengan menyertakan tanda & (address-of).',
    targetId: 'io-scanf'
  },
  {
    id: 'qs-struct-typedef',
    question: 'Apa perbedaan struct biasa dan typedef struct?',
    recommendation: 'typedef memungkinkan membuat nama alias tipe data sehingga tidak perlu mengetik kata "struct" berulang kali.',
    targetId: 'struct-typedef-compare'
  },
  {
    id: 'qs-include-header',
    question: 'Untuk apa hashtag #include di bagian atas kode?',
    recommendation: 'Mengimpor pustaka (header file) yang berisi deklarasi fungsi seperti printf, scanf, malloc, dll.',
    targetId: 'import-stdio'
  },
  {
    id: 'qs-malloc-free',
    question: 'Bagaimana cara mengalokasikan memori dinamis?',
    recommendation: 'Gunakan malloc() dari <stdlib.h> dan WAJIB membebaskannya dengan free().',
    targetId: 'ptr-malloc'
  }
];

export const C_REFERENCES = [
  // --- IMPORTS & HEADERS ---
  {
    id: 'import-stdio',
    title: '#include <stdio.h>',
    category: 'imports',
    summary: 'Standard Input Output Header (Standard I/O)',
    description: 'Header paling wajib di Bahasa C. Menyediakan fungsi dasar untuk membaca input (scanf, fgets, getchar) dan menampilkan output (printf, puts, putchar).',
    code: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    tip: 'Gunakan kurung siku tumpul <...> untuk library bawaan sistem C, dan tanda kutip ganda "myheader.h" untuk header lokal buatan sendiri.'
  },
  {
    id: 'import-stdlib',
    title: '#include <stdlib.h>',
    category: 'imports',
    summary: 'Standard Utility Library Header',
    description: 'Menyediakan fungsi alokasi memori dinamis (malloc, calloc, realloc, free), kontrol proses (exit), konversi tipe data (atoi, atof), dan pembuatan angka acak (rand, srand).',
    code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = (int*) malloc(5 * sizeof(int)); // Alokasi memori
    if (arr == NULL) return 1;

    free(arr); // Selalu bebaskan memori!
    return 0;
}`,
    tip: 'Jika program menggunakan malloc() atau exit(), Anda WAJIB menyertakan #include <stdlib.h>.'
  },
  {
    id: 'import-string',
    title: '#include <string.h>',
    category: 'imports',
    summary: 'String Manipulation Library',
    description: 'Menyediakan fungsi untuk memproses array karakter (string) seperti menghitung panjang (strlen), menyalin (strcpy), menggabungkan (strcat), dan membandingkan (strcmp).',
    code: `#include <stdio.h>
#include <string.h>

int main() {
    char nama[50] = "Budi";
    printf("Panjang string: %zu\\n", strlen(nama)); // Output: 4
    if (strcmp(nama, "Budi") == 0) {
        printf("Nama cocok!\\n");
    }
    return 0;
}`,
    tip: 'Jangan membandingkan string dengan operator == (misal nama == "Budi"). Di Bahasa C, itu hanya membandingkan alamat memori! Gunakan strcmp().'
  },
  {
    id: 'import-math',
    title: '#include <math.h>',
    category: 'imports',
    summary: 'Mathematical Functions Library',
    description: 'Menyediakan fungsi matematika seperti akar kuadrat (sqrt), perpangkatan (pow), trigonometri (sin, cos, tan), dan pembulatan (floor, ceil).',
    code: `#include <stdio.h>
#include <math.h>

int main() {
    double hasil = sqrt(16.0); // Hasil: 4.0
    double pangkat = pow(2.0, 3.0); // Hasil: 8.0
    printf("Akar: %.1f, Pangkat: %.1f\\n", hasil, pangkat);
    return 0;
}`,
    tip: 'Saat mengompilasi menggunakan GCC di Linux/Terminal, tambahkan flag -lm di akhir perintah (contoh: gcc main.c -lm).'
  },
  {
    id: 'import-stdbool',
    title: '#include <stdbool.h>',
    category: 'imports',
    summary: 'Boolean Data Type Header',
    description: 'Mengenalkan tipe data boolean true / false dan tipe bool di Bahasa C (C99 ke atas).',
    code: `#include <stdio.h>
#include <stdbool.h>

int main() {
    bool isAktif = true;
    if (isAktif) {
        printf("Status: Aktif\\n");
    }
    return 0;
}`,
    tip: 'Secara bawaan di C purba (C89), C menggunakan angka 0 untuk false dan non-0 untuk true. #include <stdbool.h> membuat kode lebih bersih.'
  },

  // --- INPUT & OUTPUT ---
  {
    id: 'io-printf',
    title: 'printf() - Menampilkan Output',
    category: 'io',
    summary: 'Print Formatted Output',
    description: 'Fungsi dasar dari <stdio.h> untuk mencetak teks bertarget ke konsol layar dengan format tertentu menggunakan Format Specifiers (%d, %f, %s, dll).',
    code: `#include <stdio.h>

int main() {
    int umur = 20;
    float ipk = 3.85;
    char nama[] = "Andi";

    printf("Nama: %s | Umur: %d tahun | IPK: %.2f\\n", nama, umur, ipk);
    return 0;
}`,
    tip: 'Gunakan \\n di akhir string untuk membuat baris baru (newline).'
  },
  {
    id: 'io-scanf',
    title: 'scanf() - Membaca Input Angka/Karakter',
    category: 'io',
    summary: 'Scan Formatted Input',
    description: 'Fungsi membaca input dari keyboard. WAJIB menggunakan tanda ampersand (&) sebelum nama variabel untuk memberikan alamat memori tempat data disimpan.',
    code: `#include <stdio.h>

int main() {
    int umur;
    printf("Masukkan umur Anda: ");
    scanf("%d", &umur); // Jangan lupa tanda &

    printf("Umur Anda: %d\\n", umur);
    return 0;
}`,
    tip: 'PENTING: Jangan gunakan & jika variabelnya adalah Array String (karakter array), karena nama array sudah merepresentasikan alamat memori.'
  },
  {
    id: 'io-fgets',
    title: 'fgets() - Membaca Input Teks/Kalimat Safe',
    category: 'io',
    summary: 'File/Standard Input Get String',
    description: 'Cara TERAMAN membaca teks atau string bermutasi termasuk spasi. Mencegah bahaya Buffer Overflow yang sering terjadi pada gets() atau scanf("%s").',
    code: `#include <stdio.h>
#include <string.h>

int main() {
    char namaLengkap[50];
    printf("Masukkan Nama Lengkap: ");
    fgets(namaLengkap, sizeof(namaLengkap), stdin);

    // Menghapus karakter newline (\\n) yang ikut terbaca oleh fgets
    namaLengkap[strcspn(namaLengkap, "\\n")] = 0;

    printf("Halo, %s!\\n", namaLengkap);
    return 0;
}`,
    tip: 'Hindari penggunaan fungsi gets() karena sudah dihapus dari standar C modern akibat kerentanan keamanan parah.'
  },

  // --- STRUCT & TYPEDEF ---
  {
    id: 'struct-basic',
    title: 'struct - Struktur Data Kustom',
    category: 'struct',
    summary: 'Mengkombinasikan beberapa variabel dengan tipe data berbeda',
    description: '`struct` (Structure) adalah fitur C untuk mengelompokkan variabel-variabel terkait (disebut member/field) ke dalam satu objek tunggal.',
    code: `#include <stdio.h>
#include <string.h>

// Definisi struktur Mahasiswa
struct Mahasiswa {
    char nama[50];
    int nim;
    float ipk;
};

int main() {
    // Deklarasi variabel ber-tipe struct Mahasiswa
    struct Mahasiswa mhs1;

    strcpy(mhs1.nama, "Budi Santoso");
    mhs1.nim = 12345;
    mhs1.ipk = 3.75;

    printf("NIM: %d, Nama: %s\\n", mhs1.nim, mhs1.nama);
    return 0;
}`,
    tip: 'Tanpa typedef, setiap kali ingin membuat variabel baru Anda harus mengetikkan kata "struct Mahasiswa mhs1;".'
  },
  {
    id: 'typedef-basic',
    title: 'typedef - Alias Tipe Data',
    category: 'struct',
    summary: 'Memberikan nama alias baru untuk tipe data yang sudah ada',
    description: '`typedef` digunakan untuk membuat nama samaran (alias) baru pada tipe data bawaan maupun tipe data kustom agar lebih singkat dan mudah dibaca.',
    code: `#include <stdio.h>

typedef unsigned long ulong;
typedef int AngkaBulat;

int main() {
    ulong populasi = 8000000000;
    AngkaBulat umur = 25;

    printf("Populasi: %lu, Umur: %d\\n", populasi, umur);
    return 0;
}`,
    tip: 'Typedef sangat membantu menyederhanakan kode saat menggunakan pointer fungsi atau tipe data yang panjang.'
  },
  {
    id: 'struct-typedef-compare',
    title: 'typedef struct - Kombinasi Terbaik',
    category: 'struct',
    summary: 'Praktik standar industri dalam menulis struktur Bahasa C',
    description: 'Menggabungkan `typedef` dan `struct` membuat definisi tipe data kustom yang bersih tanpa perlu mengetik kata `struct` setiap deklarasi variabel.',
    code: `#include <stdio.h>

// Definisi typedef struct
typedef struct {
    int x;
    int y;
} Titik;

int main() {
    // Cukup gunakan "Titik" tanpa kata "struct"!
    Titik p1 = {10, 20};

    printf("Koordinat: (%d, %d)\\n", p1.x, p1.y);
    return 0;
}`,
    tip: 'Ini adalah idiom C yang paling direkomendasikan saat membuat modul atau pustaka C.'
  },

  // --- POINTERS & MEMORY ---
  {
    id: 'ptr-basic',
    title: 'Pointer (*) & Address-of (&)',
    category: 'pointers',
    summary: 'Variabel penyimpan alamat memori RAM',
    description: 'Pointer adalah variabel yang menyimpan ALAMAT MEMORI dari variabel lain. Operator `&` digunakan untuk mengambil alamat memori, sedangkan `*` (dereference) digunakan untuk mengakses nilai di alamat tersebut.',
    code: `#include <stdio.h>

int main() {
    int angka = 42;
    int *ptr = &angka; // ptr menyimpan alamat dari variabel angka

    printf("Nilai angka : %d\\n", angka);
    printf("Alamat angka: %p\\n", (void*)&angka);
    printf("Nilai via ptr: %d\\n", *ptr); // dereferencing

    *ptr = 99; // Mengubah nilai angka melalui pointer!
    printf("Nilai angka baru: %d\\n", angka);
    return 0;
}`,
    tip: 'Hati-hati dengan Dangling Pointer atau Uninitialized Pointer! Selalu inisialisasi pointer dengan NULL jika belum menunjuk variabel.'
  },
  {
    id: 'ptr-malloc',
    title: 'malloc() & free() - Memori Dinamis',
    category: 'pointers',
    summary: 'Alokasi Memori di Heap pada Runtime',
    description: '`malloc()` mengalokasikan sejumlah byte memori di Heap secara dinamis saat program berjalan. `free()` membebaskan memori tersebut agar tidak terjadi Memory Leak.',
    code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 5;
    // Alokasi array 5 integer secara dinamis
    int *arr = (int*) malloc(n * sizeof(int));

    if (arr == NULL) {
        printf("Gagal mengalokasikan memori!\\n");
        return 1;
    }

    for (int i = 0; i < n; i++) {
        arr[i] = (i + 1) * 10;
        printf("%d ", arr[i]);
    }
    printf("\\n");

    free(arr); // Bebaskan memori Heap!
    arr = NULL; // Best practice
    return 0;
}`,
    tip: 'Lupa memanggil free() dapat menyebabkan penggunaan RAM program membengkak (Memory Leak).'
  },

  // --- PREPROCESSOR ---
  {
    id: 'prep-define',
    title: '#define & Macro',
    category: 'preprocessor',
    summary: 'Konstanta dan Makro sebelum Kompilasi',
    description: 'Pengarah pra-pemroses `#define` menggantikan semua kemunculan token identifier dengan teks substitusi sebelum kompilasi dimulai.',
    code: `#include <stdio.h>

#define PI 3.14159
#define KEBUSUSAN(x) ((x) * (x))

int main() {
    double r = 7.0;
    double luas = PI * KEBUSUSAN(r);
    printf("Luas lingkaran: %.2f\\n", luas);
    return 0;
}`,
    tip: 'Selalu gunakan kurung buka-tutup di sekitar parameter makro untuk menghindari kesalahan presedensi matematika.'
  }
];

export const FORMAT_SPECIFIERS = [
  { specifier: '%d atau %i', type: 'Integer (Signed)', description: 'Mencetak angka bulat bertanda (desimal 32-bit)', example: 'printf("%d", 42);' },
  { specifier: '%u', type: 'Unsigned Integer', description: 'Angka bulat positif saja', example: 'printf("%u", 3000000000U);' },
  { specifier: '%f', type: 'Float', description: 'Angka pecahan desimal (presisi tunggal)', example: 'printf("%.2f", 3.14159); -> 3.14' },
  { specifier: '%lf', type: 'Double', description: 'Angka pecahan desimal presisi ganda', example: 'scanf("%lf", &doubleVar);' },
  { specifier: '%c', type: 'Char', description: 'Karakter tunggal ASCII', example: 'printf("%c", \'A\');' },
  { specifier: '%s', type: 'String (char array)', description: 'Teks / Array karakter terterminasi null (\\0)', example: 'printf("%s", "Halo");' },
  { specifier: '%p', type: 'Pointer Address', description: 'Menampilkan alamat memori dalam heksadesimal', example: 'printf("%p", (void*)&var);' },
  { specifier: '%x / %X', type: 'Hexadecimal', description: 'Angka berbasis 16 (huruf kecil / besar)', example: 'printf("%X", 255); -> FF' }
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Pustaka header C manakah yang WAJIB disertakan untuk menggunakan fungsi printf() dan scanf()?',
    options: ['#include <stdlib.h>', '#include <stdio.h>', '#include <string.h>', '#include <math.h>'],
    correct: 1,
    explanation: '<stdio.h> (Standard Input Output) berisi deklarasi fungsi I/O utama seperti printf dan scanf.'
  },
  {
    id: 2,
    question: 'Apa kegunaan utama dari kata kunci `typedef` di Bahasa C?',
    options: [
      'Mengalokasikan memori dinamis di RAM Heap',
      'Membuat nama alias/samaran baru untuk tipe data',
      'Menghapus variabel dari memori',
      'Mengimpor file header eksternal'
    ],
    correct: 1,
    explanation: 'typedef digunakan untuk menyederhanakan nama tipe data atau menyamarkan `struct` agar lebih mudah digunakan.'
  },
  {
    id: 3,
    question: 'Fungsi manakah yang paling AMAN digunakan untuk membaca string kalimat ber-spasi dari user tanpa bahaya Buffer Overflow?',
    options: ['gets()', 'scanf("%s")', 'fgets()', 'read()'],
    correct: 2,
    explanation: 'fgets() sangat aman karena menerima parameter batas maksimum ukuran buffer yang dapat dibaca.'
  },
  {
    id: 4,
    question: 'Apa fungsi operator ampersand (&) pada panggilan `scanf("%d", &angka)`?',
    options: [
      'Mengambil nilai isi variabel angka',
      'Memberikan alamat memori variabel angka tempat data disimpan',
      'Mengubah angka menjadi string',
      'Menjumlahkan nilai angka'
    ],
    correct: 1,
    explanation: 'scanf membutuhkan alamat lokasi memori (pointer) untuk menuliskan hasil input user ke variabel tersebut.'
  },
  {
    id: 5,
    question: 'Setelah selesai menggunakan memori yang dialokasikan dengan malloc(), fungsi apa yang wajib dipanggil?',
    options: ['delete()', 'clear()', 'free()', 'close()'],
    correct: 2,
    explanation: 'free() membebaskan alokasi memori di heap agar tidak menimbulkan kebocoran memori (Memory Leak).'
  }
];
