# Atlas Para Realm

Portofolio statis tanpa framework dan tanpa proses build.

## Menjalankan di komputer
Jangan klik dua kali `index.html`, karena browser memblokir modul JavaScript dari `file://`.
Jalankan dari folder ini:

    python -m http.server 8000

lalu buka http://localhost:8000. (Alternatif: ekstensi Live Server di VS Code.)

## Struktur

    index.html, config.js   kerangka dan pengaturan umum
    css/base.css            tema bersama
    core/                   mesin: router, peta, pemuat realm, embed
    realms/registry.js      daftar realm aktif
    realms/<id>/
      manifest.js           nama, warna, posisi di peta
      page.js               isi halaman
      data.js               kontenmu (opsional)
      island.svg            gambar tombol di peta
      style.css             gaya khusus (opsional)

## Mengisi data
| Realm    | File                      | Yang diisi |
|----------|---------------------------|------------|
| Soul     | realms/soul/data.js       | profil, data diri, keahlian, kontak |
| Illusion | realms/illusion/data.js   | URL itch.io, daftar proyek, `embedId` |
| Magic    | realms/magic/data.js      | `username` GitHub, `pinned` |
| Wonder   | realms/wonder/data.js     | URL profil, `uid` tiap model |

Nama pemilik di peta ada di `config.js`.

- `embedId` itch.io: buka halaman edit proyek > Distribute > Embed game. Ambil angka setelah `itch.io/embed/`.
- `uid` Sketchfab: 32 karakter di ujung alamat halaman model.
- GitHub API tanpa login dibatasi 60 permintaan per jam per alamat IP. Hasilnya disimpan selama tab terbuka.

## Menambah realm
1. Salin `realms/_template` menjadi, misalnya, `realms/music`.
2. Ubah `manifest.js`, `page.js`, dan `island.svg`.
3. Tambahkan `'music',` di `realms/registry.js`.

Realm lama dan `core/` tidak perlu disentuh. Nama folder hanya boleh huruf kecil, angka, dan tanda hubung,
dan menjadi alamat halaman (`#music`).

Gambar boleh PNG/WebP: tambahkan `icon: 'pulau.webp'` di manifest (rasio 5:4).
Untuk menyembunyikan realm sementara, hapus atau komentari barisnya di registry.

## Mempublikasikan (GitHub Pages)
Unggah isi folder ini ke repositori, lalu buka Settings > Pages > Deploy from a branch,
pilih `main` dan folder `/ (root)`. Tambahkan file kosong `.nojekyll` agar semua file
disajikan apa adanya, termasuk folder berawalan `_`.
