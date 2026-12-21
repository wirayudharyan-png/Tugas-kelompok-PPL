// MAINTAINER: kode bersama (REST client, helper, penyimpanan favorit)
window.App = { pages: {} };
App.BASE = 'https://pokeapi.co/api/v2';

App.get = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status === 404 ? 'Data tidak ditemukan' : 'HTTP ' + res.status);
  return res.json();
};
App.listPokemon = (offset = 0, limit = 20) => App.get(`${App.BASE}/pokemon?offset=${offset}&limit=${limit}`);
App.getPokemon = (q) => App.get(`${App.BASE}/pokemon/${encodeURIComponent(String(q).toLowerCase().trim())}`);
App.listTypes = () => App.get(`${App.BASE}/type`);
App.getType = (name) => App.get(`${App.BASE}/type/${name}`);

App.idFromUrl = (u) => u.split('/').filter(Boolean).pop();
App.art = (id) => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
App.price = (id) => {
  const pokemonId = Number(id);

  // Harga otomatis berdasarkan ID Pokémon
  return 50000 + (pokemonId % 50) * 10000;
};

App.card = (id, name) => {
  const harga = App.price(id);

  return `
    <a class="card" href="#/detail/${id}">
      <img loading="lazy" src="${App.art(id)}" alt="${name}">
      <h3>${name}</h3>
      <small>#${id}</small>
      <p><strong>Harga: Rp${harga.toLocaleString('id-ID')}</strong></p>
    </a>
  `;
};
App.favs = {
  all() { try { return JSON.parse(localStorage.getItem('favs') || '[]'); } catch { return []; } },
  has(id) { return this.all().some((f) => f.id == id); },
  toggle(id, name) {
    const l = this.all();
    const next = this.has(id) ? l.filter((f) => f.id != id) : [...l, { id, name }];
    try { localStorage.setItem('favs', JSON.stringify(next)); } catch {}
  },
};
