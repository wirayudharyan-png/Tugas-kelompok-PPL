// ANGGOTA 3: Halaman Filter berdasarkan Tipe
App.pages.types = async (el, type) => {
  el.innerHTML = '<p class="msg">Memuat tipe…</p>';
  const t = await App.listTypes();
  const names = t.results.map((r) => r.name).filter((n) => n !== 'unknown' && n !== 'shadow');
  el.innerHTML = `
    <h2>Pokémon berdasarkan tipe</h2>
    <div class="chips">${names.map((n) => `<a class="tag ${n === type ? 'on' : ''}" href="#/types/${n}">${n}</a>`).join('')}</div>
    <div id="res"><p class="msg">Pilih satu tipe untuk melihat Pokémon-nya.</p></div>`;
  if (!type) return;
  const res = document.getElementById('res');
  res.innerHTML = '<p class="msg">Memuat…</p>';
  const d = await App.getType(type);
  const list = d.pokemon.map((x) => x.pokemon).filter((p) => +App.idFromUrl(p.url) < 10000).slice(0, 40);
  res.innerHTML = list.length
    ? `<div class="grid">${list.map((p) => App.card(App.idFromUrl(p.url), p.name)).join('')}</div>`
    : '<p class="msg">Belum ada Pokémon untuk tipe ini.</p>';
};
