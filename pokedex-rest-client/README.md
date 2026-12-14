# Pokédex Rest Client

Aplikasi web sederhana (Rest Client) yang mengonsumsi **PokéAPI** (https://pokeapi.co/api/v2), tanpa API key.
Dibuat dengan HTML, CSS, dan JavaScript murni. Cara menjalankan: buka `index.html` di browser.

## Pembagian fitur
| Peran | Fitur | File |
|---|---|---|
| Maintainer | Kerangka, REST client, router | `index.html`, `js/api.js`, `js/app.js`, `css/style.css` |
| Developer 1 | Daftar Pokémon + pagination | `js/pages/list.js` |
| Developer 2 | Pencarian + detail | `js/pages/search.js` |
| Developer 3 | Filter per tipe | `js/pages/types.js` |
| Developer 4 (opsional) | Favorit | `js/pages/favorites.js` |

Jika kelompok hanya 3 orang, gabungkan Favorit ke salah satu anggota.

## Alur Git (agar kontribusi tercatat)
1. Maintainer membuat repo GitHub, lalu **Settings > Collaborators** dan undang semua anggota serta `rudyekoprasetya`.
2. Maintainer push kerangka awal ke `main`.
3. Tiap developer membuat branch sendiri: `git checkout -b feature/nama-fitur`.
4. Commit sering dengan pesan jelas, misalnya `feat: tambah pagination daftar pokemon`.
5. Push branch, buka **Pull Request** ke `main`, Maintainer me-review dan merge.
