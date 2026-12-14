// ANGGOTA 2: Halaman Pencarian + Halaman Detail Pokémon
App.pages.search = async (el, q) => {
  q = q ? decodeURIComponent(q) : '';
  el.innerHTML = `
    <h2>Cari Pokémon</h2>
    <form id="sf" class="search"><input id="q" value="${q.replace(/"/g, '')}" placeholder="Nama atau nomor, mis. pikachu / 25" required><button class="btn">Cari</button></form>
    <div id="res"></div>`;
  document.getElementById('sf').onsubmit = (e) => {
    e.preventDefault();
    location.hash = '#/search/' + encodeURIComponent(document.getElementById('q').value.trim());
  };
  if (!q) { document.getElementById('res').innerHTML = '<p class="msg">Ketik nama atau nomor Pokémon, lalu tekan Cari.</p>'; return; }
  try {
    const p = await App.getPokemon(q);
    document.getElementById('res').innerHTML = `<div class="grid one">${App.card(p.id, p.name)}</div>`;
  } catch (e) {
    document.getElementById('res').innerHTML = `<p class="msg err">Pokémon "${q.replace(/</g, '')}" tidak ditemukan. Periksa ejaan nama atau nomornya.</p>`;
  }
};

App.pages.detail = async (el, id) => {
  el.innerHTML = '<p class="msg">Memuat detail…</p>';
  const p = await App.getPokemon(id);
  const fav = App.favs.has(p.id);
  el.innerHTML = `
    <a href="javascript:history.back()">Kembali</a>
    <section class="detail">
      <img src="${App.art(p.id)}" alt="${p.name}">
      <div>
        <h2>${p.name} <small>#${p.id}</small></h2>
        <p>${p.types.map((t) => `<span class="tag">${t.type.name}</span>`).join(' ')}</p>
        <p>Tinggi ${p.height / 10} m, berat ${p.weight / 10} kg</p>
        ${p.stats.map((s) => `<div class="stat"><span>${s.stat.name}</span><div><i style="width:${Math.min(100, s.base_stat / 1.6)}%"></i></div><b>${s.base_stat}</b></div>`).join('')}
        <button id="fav" class="btn">${fav ? 'Hapus dari favorit' : 'Tambah ke favorit'}</button>
      </div>
    </section>`;
  document.getElementById('fav').onclick = () => { App.favs.toggle(p.id, p.name); App.pages.detail(el, id); };
};
