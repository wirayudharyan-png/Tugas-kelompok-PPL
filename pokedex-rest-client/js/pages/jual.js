App.pages.jual = async (el) => {
  el.innerHTML = `
    <h2>Jual Pokémon</h2>
    <form id="form-jual">
      <label>Nama Pokémon</label>
      <input type="text" id="nama-pokemon"
        placeholder="Masukkan nama Pokémon" required>

      <label>Jumlah</label>
      <input type="number" id="jumlah"
        min="1" value="1" required>

      <button type="submit">Jual Pokémon</button>
    </form>
    <div id="hasil-jual"></div>
  `;

  document.getElementById('form-jual').addEventListener('submit', (e) => {
    e.preventDefault();

    const nama = document.getElementById('nama-pokemon').value;
    const jumlah = Number(document.getElementById('jumlah').value);

    const data = JSON.parse(localStorage.getItem('jualPokemon') || '[]');
    data.push({ nama, jumlah });

    localStorage.setItem('jualPokemon', JSON.stringify(data));

    document.getElementById('hasil-jual').innerHTML =
      `<p>Pokémon ${nama} berhasil dimasukkan ke daftar jual!</p>`;
  });
};