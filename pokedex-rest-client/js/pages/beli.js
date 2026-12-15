Bu
App.pages.beli = async (el) => {
  const data = JSON.parse(localStorage.getItem('jualPokemon') || '[]');

  el.innerHTML = `
    <h2>Beli Pokémon</h2>
    <div class="grid">
      ${data.length === 0
        ? '<p>Belum ada Pokémon yang dijual.</p>'
        : data.map((p, i) => `
          <div class="card">
            <h3>${p.nama}</h3>
            <p>Jumlah tersedia: ${p.jumlah}</p>
            <button onclick="beliPokemon(${i})">Beli</button>
          </div>
        `).join('')}
    </div>
  `;
};

window.beliPokemon = (i) => {
  const data = JSON.parse(localStorage.getItem('jualPokemon') || '[]');

  if (data[i].jumlah > 1) {
    data[i].jumlah--;
  } else {
    data.splice(i, 1);
  }

  localStorage.setItem('jualPokemon', JSON.stringify(data));
  App.pages.beli(document.getElementById('app'));
};