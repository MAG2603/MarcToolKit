export const marcData = [
  // =================================================================
  // GROUP 0XX: DATA KONTROL & KODE TETAP
  // =================================================================
  {
    tag: "LDR",
    name: "Leader",
    desc: "Status rekaman. Default INLIS: 'c' (Corrected) atau 'a' (Full Level).",
    category: "0XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "", content: "01800cam a2200397 a 4500", label: "Default INLIS" }
    ]
  },
  {
    tag: "001",
    name: "Nomor Kontrol",
    desc: "Nomor unik sistem (Generate Otomatis oleh INLIS).",
    category: "0XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "", content: "INLIS000000001159527", label: "Auto Generate" }
    ]
  },
  {
    tag: "005",
    name: "Waktu Transaksi",
    desc: "Waktu terakhir disimpan. Format: YYYYMMDDHHMMSS.0",
    category: "0XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "", content: "20250802102809.0", label: "Timestamp" }
    ]
  },
  {
    tag: "006",
    name: "Karakteristik Material",
    desc: "Kode karakteristik tambahan untuk material khusus.",
    category: "0XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "", content: "a####g#b####000#0#", label: "Fixed Length" }
    ]
  },
  {
    tag: "008",
    name: "Data Panjang Tetap",
    desc: "Aturan Posisi 06:\n's' = Tahun Tunggal (Tanpa ©)\n't' = Ada Tahun Terbit & Hak Cipta",
    category: "0XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "", content: "230126s2022####yoi####g#b####000#0#ind##", label: "Tahun Tunggal (s)" },
      { inds: "", content: "230126t20222022yoi####g#b####000#0#ind##", label: "Ada Hak Cipta (t)" }
    ]
  },
  {
    tag: "020",
    name: "ISBN",
    desc: "Nomor Buku Standar. Tulis tanda hubung (-) sesuai fisik buku.",
    category: "0XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a 978-602-291-884-4", label: "ISBN 13 Digit" }
    ]
  },
  {
    tag: "035",
    name: "No. Kontrol Sistem Lain",
    desc: "Nomor dari sistem perpustakaan lama (sebelum migrasi).",
    category: "0XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a 0010-0322004418", label: "Nomor Lama" }
    ]
  },
  {
    tag: "040",
    name: "Sumber Katalogisasi",
    desc: "Agen pembuat katalog. Wajib isi kode Perpusnas (JKPNPNA).",
    category: "0XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a JKPNPNA $b ind $e rda", label: "Standar Perpusnas" }
    ]
  },
  {
    tag: "041",
    name: "Kode Bahasa",
    desc: "Gunakan jika buku terjemahan atau multi-bahasa.",
    category: "0XX",
    indicators: "0: Tidak Ada / 1: Ada Terjemahan",
    example: [
      { inds: "1#", content: "$a ind $h eng", label: "Terjemahan (Indo <-- Inggris)" },
      { inds: "0#", content: "$a indeng", label: "Dua Bahasa (Indo & Inggris)" }
    ]
  },
  {
    tag: "043",
    name: "Kode Area Geografis",
    desc: "Format: a-Negara-Provinsi (Lihat tabel kode area).",
    category: "0XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a a-io-jt", label: "Asia - Indonesia - Jawa Tengah" }
    ]
  },
  {
    tag: "082",
    name: "Klasifikasi DDC",
    desc: "Indikator 2 wajib '4' (Sumber Lokal/Perpusnas).",
    category: "0XX",
    indicators: "0: Lengkap / 4: Sumber Lokal",
    example: [
      { inds: "04", content: "$a 297.382 $2 [23]", label: "DDC Edisi 23" }
    ]
  },
  {
    tag: "084",
    name: "Call Number (Lokal)",
    desc: "Rumus: Klasifikasi + 3 Huruf Kapital Pengarang + 1 Huruf Kecil Judul.",
    category: "0XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a 297.382 AYA h", label: "Contoh: Ayang -> AYA" },
      { inds: "##", content: "$a 616.968 07 RAH e", label: "Contoh: Rahman -> RAH" }
    ]
  },

  // =================================================================
  // GROUP 1XX: ENTRI UTAMA
  // =================================================================
  {
    tag: "100",
    name: "Nama Orang (Pengarang)",
    desc: "Aturan Indikator Penting:\n0 = Nama Tunggal/Asli\n1 = Nama Dibalik (Surname)\n3 = Nama Marga/Clan (Siregar, Nasution)\n\n*Gelar Akademik JANGAN ditulis.",
    category: "1XX",
    indicators: "0: Asli / 1: Dibalik / 3: Marga",
    example: [
      { inds: "0#", content: "$a Ayang Utriza Yakin $e pengarang", label: "Ind 0: Nama Asli" },
      { inds: "1#", content: "$a Ahmad Murdhani, $c Lalu $c Haji, $d 1971- $e penulis", label: "Ind 1: Dibalik (+Gelar Adat)" },
      { inds: "3#", content: "$a Siregar, Yunita, $d 1994- $e penulis", label: "Ind 3: Nama Marga/Clan" }
    ]
  },
  {
    tag: "110",
    name: "Badan Korporasi",
    desc: "Karya oleh Tim/Lembaga/Panitia.",
    category: "1XX",
    indicators: "2: Urutan Langsung",
    example: [
      { inds: "2#", content: "$a CV Jejak. $b Tim Redaksi $e pengarang", label: "Tim Redaksi" },
      { inds: "2#", content: "$a Komik Pendidikan.id. $b Tim $e pengarang", label: "Tim Komik" }
    ]
  },

  // =================================================================
  // GROUP 2XX: JUDUL & EDISI
  // =================================================================
  {
    tag: "245",
    name: "Pernyataan Judul",
    desc: "Aturan Indikator 1:\n1 = Jika ada Pengarang (Tag 100/110)\n0 = Jika TIDAK ada Pengarang (Judul jadi entri utama)",
    category: "2XX",
    indicators: "1: Ada Pengarang / 0: Tidak Ada",
    example: [
      { inds: "10", content: "$a Hidup dalam doa / $c karya Ayang Utriza Yakin", label: "Ada Pengarang (Ind: 1)" },
      { inds: "00", content: "$a Antologi Puisi Nusantara / $c [tanpa pengarang utama]", label: "Tanpa Pengarang (Ind: 0)" },
      { inds: "10", content: "$a Mutiara muda / $c Ramaysi Putri [dan 10 lainnya]", label: "Pengarang > 5 Orang" }
    ]
  },
  {
    tag: "250",
    name: "Edisi",
    desc: "Gabungkan info Edisi dan Cetakan sesuai fisik buku.",
    category: "2XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a Edisi pertama", label: "Edisi Saja" },
      { inds: "##", content: "$a Edisi pertama, Cetakan ke-2", label: "Edisi & Cetakan" }
    ]
  },
  {
    tag: "264",
    name: "Impresium (RDA)",
    desc: "Tag ini harus DIULANG (Repeatable) bedasarkan fungsinya (Indikator 2):\n1 = Penerbit\n2 = Distributor\n4 = Hak Cipta (©)",
    category: "2XX",
    indicators: "1: Terbit / 2: Distribusi / 4: ©",
    example: [
      { inds: "#1", content: "$a Yogyakarta: $b Bentang Pustaka, $c 2022", label: "Ind 1: Penerbit (Publikasi)" },
      { inds: "#2", content: "$a Bandung: $b Mizan, $c [tahun tidak teridentifikasi]", label: "Ind 2: Distributor (Jika beda)" },
      { inds: "#4", content: "$c © 2022", label: "Ind 4: Tahun Hak Cipta" }
    ]
  },

  // =================================================================
  // GROUP 3XX: DESKRIPSI FISIK
  // =================================================================
  {
    tag: "300",
    name: "Deskripsi Fisik",
    desc: "Aturan Khusus:\n- cm ditulis tanpa titik.\n- Halaman tak bernomor ditulis 'xx halaman tidak bernomor'.",
    category: "3XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a xxvi, 302 halaman: $b ilustrasi; $c 20 cm", label: "Buku Standar" },
      { inds: "##", content: "$a 32 halaman tidak bernomor: $b ilus.; $c 21 cm", label: "Halaman Tak Bernomor" }
    ]
  },
  {
    tag: "336",
    name: "Jenis Konten (RDA)",
    desc: "Default 'teks'. Tambah baris kedua 'citra diam' HANYA JIKA ilustrasi > 20% isi buku.",
    category: "3XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "##", content: "$a teks $2 rdacontent", label: "Konten Teks" },
      { inds: "##", content: "$a citra diam $2 rdacontent", label: "Konten Gambar (Jika Banyak)" }
    ]
  },
  {
    tag: "337",
    name: "Jenis Media (RDA)",
    desc: "Tanpa perantara (Buku Cetak).",
    category: "3XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "##", content: "$a tanpa perantara $2 rdamedia", label: "Media Cetak" }
    ]
  },
  {
    tag: "338",
    name: "Jenis Wadah (RDA)",
    desc: "Volume (Jilid).",
    category: "3XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "##", content: "$a volume $2 rdacarrier", label: "Wadah Volume" }
    ]
  },

  // =================================================================
  // GROUP 4XX: SERI
  // =================================================================
  {
    tag: "490",
    name: "Pernyataan Seri",
    desc: "Aturan Indikator 1:\n0 = Seri Tidak Ditelusur (Hanya dicatat)\n1 = Seri Ditelusur (Ada Tag 8XX)",
    category: "4XX",
    indicators: "0: Tidak Ditelusur / 1: Ditelusur",
    example: [
      { inds: "0#", content: "$a Seri Pendidikan", label: "Seri Biasa (Ind: 0)" }
    ]
  },

  // =================================================================
  // GROUP 5XX: CATATAN
  // =================================================================
  {
    tag: "500",
    name: "Catatan Umum",
    desc: "Info fleksibel. Gunakan untuk Indeks, Judul Asli (terjemahan), atau keterangan Jilid.",
    category: "5XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a Indeks", label: "Ada Indeks" },
      { inds: "##", content: "$a Judul asli: Harry Potter", label: "Judul Asli (Terjemahan)" },
      { inds: "##", content: "$a Jilid yang diterima: Jilid 1", label: "Keterangan Jilid" }
    ]
  },
  {
    tag: "504",
    name: "Bibliografi",
    desc: "Bedakan penulisannya berdasarkan posisi daftar pustaka.",
    category: "5XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a Termasuk bibliografi", label: "Tersebar (Per Bab/Footnote)" },
      { inds: "##", content: "$a Bibliografi: halaman 50", label: "Terkumpul (Di Akhir)" }
    ]
  },
  {
    tag: "521",
    name: "Kelompok Sasaran",
    desc: "Target pembaca (Usia, Kelas, Jenjang).",
    category: "5XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a Untuk SDIT Kelas VI", label: "Target Pembaca" }
    ]
  },
  {
    tag: "542",
    name: "Hak Cipta",
    desc: "Informasi pemegang hak cipta.",
    category: "5XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a Hasan Ali $c Deepublish", label: "Pemegang Hak" }
    ]
  },
  {
    tag: "546",
    name: "Catatan Bahasa",
    desc: "Penjelasan deskriptif dari kode bahasa di Tag 041.",
    category: "5XX",
    indicators: "Keduanya Kosong (#)",
    example: [
      { inds: "##", content: "$a Teks dalam Bahasa Indonesia", label: "Satu Bahasa" },
      { inds: "##", content: "$a Teks dalam B.Indonesia dan B.Inggris", label: "Dua Bahasa" }
    ]
  },

  // =================================================================
  // GROUP 6XX: SUBJEK
  // =================================================================
  {
    tag: "600",
    name: "Subjek Nama Orang",
    desc: "Tokoh yang dibahas (Biografi). Aturan Indikator SAMA dengan Tag 100.",
    category: "6XX",
    indicators: "0: Nama Asli / 1: Dibalik",
    example: [
      { inds: "0#", content: "$a Munir, $d 1965-2004", label: "Ind 0: Nama Asli" },
      { inds: "1#", content: "$a Soekarno, $d 1901-1970", label: "Ind 1: Nama Dibalik" }
    ]
  },
  {
    tag: "650",
    name: "Subjek Topik",
    desc: "Topik utama. Indikator 2 wajib '4' (Sumber Lokal/Perpusnas).",
    category: "6XX",
    indicators: "Ind 2: 4 (Lokal)",
    example: [
      { inds: "#4", content: "$a Doa dan Zikir", label: "Topik Umum" }
    ]
  },
  {
    tag: "651",
    name: "Subjek Geografis",
    desc: "Wilayah yang dibahas. Indikator 2 wajib '4' (Sumber Lokal).",
    category: "6XX",
    indicators: "Ind 2: 4 (Lokal)",
    example: [
      { inds: "#4", content: "$a Indonesia", label: "Nama Wilayah" }
    ]
  },

  // =================================================================
  // GROUP 7XX: ENTRI TAMBAHAN
  // =================================================================
  {
    tag: "700",
    name: "Nama Orang Tambahan",
    desc: "Editor, Penyunting, Penulis kedua. Aturan Indikator SAMA dengan Tag 100.",
    category: "7XX",
    indicators: "0: Asli / 1: Dibalik / 3: Marga",
    example: [
      { inds: "0#", content: "$a Supriyadi $e penyunting", label: "Ind 0: Nama Asli" },
      { inds: "1#", content: "$a Maretihaqsari, Dila $e penyunting", label: "Ind 1: Nama Dibalik" }
    ]
  },
  {
    tag: "710",
    name: "Badan Korporasi Tambahan",
    desc: "Lembaga pendukung. Indikator 2='2' (Urutan Langsung).",
    category: "7XX",
    indicators: "2: Urutan Langsung",
    example: [
      { inds: "2#", content: "$a Perpusnas RI", label: "Nama Lembaga" }
    ]
  },
  {
    tag: "740",
    name: "Judul Tambahan",
    desc: "Digunakan untuk mencatat JUDUL ASLI pada buku terjemahan.",
    category: "7XX",
    indicators: "0: Non-filing characters",
    example: [
      { inds: "0#", content: "$a Harry Potter and the philosopher's stone", label: "Judul Asli" }
    ]
  },

  // =================================================================
  // GROUP 8XX & 9XX: LOKAL
  // =================================================================
  {
    tag: "850",
    name: "Institusi Pemilik",
    desc: "Kode Holding Library (JKPNPNA).",
    category: "8XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "##", content: "$a JKPNPNA", label: "Kode Perpusnas" }
    ]
  },
  {
    tag: "999",
    name: "Nomor Inventaris",
    desc: "Nomor Barcode / Induk Lokal.",
    category: "9XX",
    indicators: "Tidak ada indikator",
    example: [
      { inds: "##", content: "$a CB-D.11 2022-000616", label: "Contoh Barcode" }
    ]
  }
];