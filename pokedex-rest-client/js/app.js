// MAINTAINER: router sederhana berbasis hash (#/halaman/parameter)
const el = document.getElementById('app');
async function route() {
  const [name = 'list', param] = location.hash.replace(/^#\/?/, '').split('/');
  const page = App.pages[name] || App.pages.list;
  document.querySelectorAll('nav a').forEach((a) => a.classList.toggle('on', a.dataset.p === name));
  try { await page(el, param); }
  catch (e) { el.innerHTML = `<p class="msg err">Gagal memuat data: ${e.message}. Periksa koneksi internet lalu muat ulang.</p>`; }
}
addEventListener('hashchange', route);
route();
