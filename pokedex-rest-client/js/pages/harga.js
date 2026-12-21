App.pages.harga = async (el) => {
  const data = JSON.parse(localStorage.getItem('jualPokemon') || '[]');

  el.innerHTML = `
    <h2>Daftar Harga Pokémon</h2>

    ${data.length === 0
      ? '<p>Belum ada data harga Pokémon.</p>'
      : `
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Pokémon</th>
              <th>Jumlah</th>
              <th>Harga</th>
            </tr>
          </thead>
          <tbody>
            ${data.map((p, i) => `
              <tr>
                <td>${i + 1}</td>
                <td>${p.nama}</td>
                <td>${p.jumlah}</td>
                <td>Rp${Number(p.harga).toLocaleString('id-ID')}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `
    }
  `;
};