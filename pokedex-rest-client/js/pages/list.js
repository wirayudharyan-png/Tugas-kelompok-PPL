// ANGGOTA 1: Halaman Daftar Pokémon (pagination)
App.pages.list = async (el, page) => {
  const p = Math.max(1, parseInt(page) || 1), L = 20;
  el.innerHTML = '<p class="msg">Memuat daftar Pokémon…</p>';
  const d = await App.listPokemon((p - 1) * L, L);
  el.innerHTML = `
    <h2>Daftar Pokémon</h2>
    <div class="grid">${d.results.map((r) => App.card(App.idFromUrl(r.url), r.name)).join('')}</div>
    <div class="pager">
      <a class="btn ${p <= 1 ? 'off' : ''}" href="#/list/${p - 1}">Sebelumnya</a>
      <span>Halaman ${p}</span>
      <a class="btn ${d.next ? '' : 'off'}" href="#/list/${p + 1}">Berikutnya</a>
    </div>`;
};
