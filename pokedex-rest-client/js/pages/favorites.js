// ANGGOTA 4: Halaman Favorit (disimpan di localStorage)
App.pages.favorites = async (el) => {
  const l = App.favs.all();
  el.innerHTML = `<h2>Pokémon favorit</h2>` + (l.length
    ? `<div class="grid">${l.map((f) => App.card(f.id, f.name)).join('')}</div>`
    : '<p class="msg">Belum ada favorit. Buka halaman detail Pokémon lalu pilih "Tambah ke favorit".</p>');
};
