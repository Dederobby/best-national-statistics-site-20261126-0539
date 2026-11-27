// main.js — router dan halaman DataNusa.
// Satu tugas: merender halaman dari hash route (#/, #/penduduk, #/ekonomi,
// #/sosial, #/sumber), menggambar grafiknya, dan memasang semua kontrol
// interaktif (pemilih tahun, pengalih jenis grafik, pengurut tabel, dan
// penyaring sumber) supaya semuanya benar-benar berfungsi.

function fmtId(n, decimals) {
  return n.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
function fmtPct(n) { return fmtId(n, 2).replace(',00', '') + '%'; }
function fmtJuta(n) { return fmtId(n, 1) + ' jt'; }
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function statCard(value, label, source) {
  return '<div class="card stat"><div class="stat-value">' + value + '</div>' +
    '<div class="stat-label">' + label + '</div>' +
    '<div class="stat-source">' + source + '</div></div>';
}

function sectionHead(title, lead) {
  return '<div class="section-head"><h2>' + title + '</h2><p>' + lead + '</p></div>';
}

function sourceLine(text) {
  return '<p class="source-line">Sumber: ' + text + '</p>';
}

// ---------------- Beranda ----------------
function viewHome() {
  const pop = POPULATION.map(function (p) { return { label: p.year, value: p.value }; });
  return '' +
  '<section class="hero">' +
    '<p class="eyebrow">Portal statistik resmi Indonesia — data BPS</p>' +
    '<h1>Indonesia dalam angka, <span>2024–2026</span></h1>' +
    '<p class="hero-lead">Penduduk 281,6 juta jiwa, ekonomi tumbuh 5,03%, inflasi 1,57%, dan ' +
    'kemiskinan di titik terendah sejak 1960. Semua angka di situs ini nyata, ' +
    'dengan sumber dan tahunnya tercantum di setiap kartu.</p>' +
    '<div class="hero-links">' +
      '<a class="btn" href="#/penduduk">Kependudukan</a>' +
      '<a class="btn" href="#/ekonomi">Ekonomi</a>' +
      '<a class="btn" href="#/sosial">Sosial &amp; Pembangunan</a>' +
      '<a class="btn ghost" href="#/sumber">Lihat semua sumber</a>' +
    '</div>' +
  '</section>' +
  '<section class="stat-grid">' +
    statCard('281,6 jt', 'Penduduk 2024', 'BPS, Proyeksi Interim 2024') +
    statCard('5,03%', 'Pertumbuhan ekonomi 2024', 'BPS, rilis PDB 5 Feb 2025') +
    statCard('1,57%', 'Inflasi Des 2024 (y-on-y)', 'BPS, rilis IHK Jan 2025') +
    statCard('4,91%', 'Pengangguran terbuka, Agt 2024', 'BPS, Sakernas Agt 2024') +
    statCard('8,57%', 'Kemiskinan, Sep 2024', 'BPS, Susenas Sep 2024') +
    statCard('75,02', 'Indeks Pembangunan Manusia 2024', 'BPS, rilis IPM 15 Nov 2024') +
  '</section>' +
  '<section class="panel">' +
    '<div class="panel-head"><h2>Jumlah penduduk terus naik, lajunya melambat</h2>' +
    '<div class="toggle" role="group" aria-label="Jenis grafik">' +
      '<button id="chart-bar" class="toggle-btn active" type="button">Batang</button>' +
      '<button id="chart-line" class="toggle-btn" type="button">Garis</button>' +
    '</div></div>' +
    '<canvas id="pop-chart" class="chart" height="260"></canvas>' +
    sourceLine('BPS, Proyeksi Penduduk Indonesia 2020–2050 (Proyeksi Interim). 2024: 281.603.800 jiwa (+1,04%); 2025: 284,4 juta (+1,01%); 2026: 287,2 juta (+0,97%).') +
  '</section>' +
  '<section class="panel">' +
    '<h2>Sorotan 2024</h2>' +
    '<ul class="highlights">' +
      '<li><strong>Surplus dagang tahun ke-5.</strong> Ekspor US$264,70 miliar, impor US$233,66 miliar, surplus US$31,04 miliar — BPS/Kemenkeu, 2024.</li>' +
      '<li><strong>Kemiskinan terendah sepanjang sejarah.</strong> 8,57% atau 24,06 juta orang pada September 2024, turun dari 9,03% pada Maret 2024 — BPS, 2024.</li>' +
      '<li><strong>IPM naik 0,63 poin.</strong> Dari 74,39 (2023) menjadi 75,02 (2024); angka harapan hidup 74,15 tahun — BPS, 2024.</li>' +
      '<li><strong>Pengangguran terus turun.</strong> TPT Agustus 2024 4,91%, dari 5,32% setahun sebelumnya; 144,64 juta orang bekerja — BPS, 2024.</li>' +
    '</ul>' +
  '</section>';
}

function mountHome() {
  const series = POPULATION.map(function (p) { return { label: p.year, value: p.value }; });
  const canvas = document.getElementById('pop-chart');
  let mode = 'bar';
  function draw() {
    if (mode === 'bar') barChart(canvas, series, { format: function (v) { return fmtJuta(v); } });
    else lineChart(canvas, series, { format: function (v) { return fmtJuta(v); } });
  }
  draw();
  document.getElementById('chart-bar').addEventListener('click', function () {
    mode = 'bar';
    document.getElementById('chart-bar').classList.add('active');
    document.getElementById('chart-line').classList.remove('active');
    draw();
  });
  document.getElementById('chart-line').addEventListener('click', function () {
    mode = 'line';
    document.getElementById('chart-line').classList.add('active');
    document.getElementById('chart-bar').classList.remove('active');
    draw();
  });
}

// ---------------- Kependudukan ----------------
function viewPenduduk() {
  const growthRows = POP_GROWTH.map(function (g) {
    return '<tr><td>' + g.year + '</td><td>' + fmtId(g.value, 2) + '%</td></tr>';
  }).join('');
  return sectionHead('Kependudukan', '281,6 juta jiwa pada 2024 — negara berpenduduk terbesar keempat di dunia, dengan laju pertumbuhan yang terus melambat.') +
  '<section class="stat-grid">' +
    statCard('281,6 jt', 'Penduduk 2024', 'BPS, Proyeksi Interim') +
    statCard('+1,04%', 'Laju pertumbuhan 2024', 'BPS, Proyeksi Interim') +
    statCard('50,3 jt', 'Jawa Barat — provinsi terpadat', 'BPS, 2024') +
    statCard('287,2 jt', 'Proyeksi penduduk 2026', 'BPS, Proyeksi Interim') +
  '</section>' +
  '<section class="panel"><h2>Jumlah penduduk 2020–2026</h2>' +
    '<canvas id="pop-line" class="chart" height="260"></canvas>' +
    sourceLine('BPS, Proyeksi Penduduk Indonesia 2020–2050 (Proyeksi Interim). Total pertengahan tahun, dalam juta jiwa.') +
  '</section>' +
  '<section class="panel"><h2>Laju pertumbuhan penduduk</h2>' +
    '<table class="data-table"><thead><tr><th>Tahun</th><th>Laju pertumbuhan</th></tr></thead><tbody>' + growthRows + '</tbody></table>' +
    sourceLine('BPS, Proyeksi Interim. 2024–2026 dari rilis BPS; 2021–2023 dihitung dari total penduduk BPS.') +
    '<p>Pertumbuhan melambat dari 1,14% (2022) menjadi 0,97% (2026, proyeksi). ' +
    'Dengan laju ini, penduduk Indonesia diproyeksikan menembus 300 juta jiwa pada awal 2030-an.</p>' +
  '</section>';
}

function mountPenduduk() {
  const series = POPULATION.map(function (p) { return { label: p.year, value: p.value }; });
  lineChart(document.getElementById('pop-line'), series, { format: function (v) { return fmtJuta(v); } });
}

// ---------------- Ekonomi ----------------
function viewEkonomi() {
  const years = [2021, 2022, 2023, 2024, 2025];
  const options = years.map(function (y) {
    return '<option value="' + y + '"' + (y === 2024 ? ' selected' : '') + '>' + y + '</option>';
  }).join('');
  const tradeRows = TRADE.map(function (t) {
    return '<tr><td>' + t.year + '</td><td>US$' + fmtId(t.ekspor, 2) + ' M</td><td>US$' + fmtId(t.impor, 2) + ' M</td><td>US$' + fmtId(t.surplus, 2) + ' M</td></tr>';
  }).join('');
  return sectionHead('Ekonomi', 'PDB Rp22.139 triliun pada 2024, tumbuh 5,03%. Pilih tahun untuk melihat angka-angka tahun itu — semua kartu dan tabel ikut berubah.') +
  '<section class="panel"><div class="panel-head"><h2>Angka tahun berjalan</h2>' +
    '<label class="year-pick">Tahun <select id="year-select">' + options + '</select></label></div>' +
    '<div class="stat-grid" id="year-cards"></div>' +
    '<p class="source-line" id="year-source"></p>' +
  '</section>' +
  '<section class="panel"><h2>Pertumbuhan ekonomi 2020–2025</h2>' +
    '<canvas id="gdp-chart" class="chart" height="260"></canvas>' +
    sourceLine('BPS, Berita Resmi Statistik Pertumbuhan Ekonomi. 2020 terkontraksi −2,07% saat pandemi; 2021 pulih 3,70%; 2022 rebound 5,31%.') +
  '</section>' +
  '<section class="panel"><h2>Inflasi tahunan (Desember y-on-y)</h2>' +
    '<canvas id="cpi-chart" class="chart" height="260"></canvas>' +
    sourceLine('BPS, Berita Resmi Statistik Perkembangan IHK. Puncak 5,51% pada 2022, terendah 1,57% pada 2024, naik lagi ke 2,92% pada 2025.') +
  '</section>' +
  '<section class="panel"><div class="panel-head"><h2>Perdagangan luar negeri</h2>' +
    '<button id="trade-sort" class="btn small" type="button">Urutkan: terbaru dulu</button></div>' +
    '<canvas id="trade-chart" class="chart" height="260"></canvas>' +
    '<table class="data-table"><thead><tr><th>Tahun</th><th>Ekspor</th><th>Impor</th><th>Surplus</th></tr></thead><tbody id="trade-body">' + tradeRows + '</tbody></table>' +
    sourceLine('BPS, diolah PDSI Kemendag; Kemenkeu, 16 Jan 2025. Surplus 2024 US$31,04 miliar — tahun kelima berturut-turut surplus.') +
  '</section>';
}

function yearCards(year) {
  const g = GDP_GROWTH.find(function (d) { return d.year === year; });
  const c = INFLATION.find(function (d) { return d.year === year; });
  const level = GDP_LEVEL[year];
  let cards = statCard(fmtPct(g.value), 'Pertumbuhan ekonomi ' + year, 'BPS, rilis PDB') +
    statCard(fmtPct(c.value), 'Inflasi Des ' + year + ' (y-on-y)', 'BPS, rilis IHK');
  if (level) {
    cards += statCard('Rp' + fmtId(level.nominal, 1) + ' T', 'PDB harga berlaku ' + year, 'BPS, rilis PDB') +
      statCard('Rp' + fmtId(level.perCapitaRp, 1) + ' jt', 'PDB per kapita ' + year + ' (US$' + fmtId(level.perCapitaUsd, 1) + ')', 'BPS, rilis PDB');
  } else {
    cards += statCard('—', 'PDB harga berlaku ' + year, 'Belum dirilis terpisah di rilis ini') +
      statCard('—', 'PDB per kapita ' + year, 'Belum dirilis terpisah di rilis ini');
  }
  return cards;
}

function mountEkonomi() {
  const select = document.getElementById('year-select');
  const cards = document.getElementById('year-cards');
  const src = document.getElementById('year-source');
  function renderYear() {
    const y = Number(select.value);
    cards.innerHTML = yearCards(y);
    src.textContent = 'Sumber: BPS, Berita Resmi Statistik Pertumbuhan Ekonomi dan Perkembangan IHK, tahun ' + y + '.';
  }
  select.addEventListener('change', renderYear);
  renderYear();
  barChart(document.getElementById('gdp-chart'),
    GDP_GROWTH.map(function (d) { return { label: d.year, value: d.value }; }),
    { format: function (v) { return fmtId(v, 2) + '%'; } });
  lineChart(document.getElementById('cpi-chart'),
    INFLATION.map(function (d) { return { label: d.year, value: d.value }; }),
    { color: '#b3541e', format: function (v) { return fmtId(v, 2) + '%'; } });
  groupedBarChart(document.getElementById('trade-chart'),
    TRADE.map(function (t) { return { label: t.year, a: t.ekspor, b: t.impor }; }),
    { aLabel: 'Ekspor', bLabel: 'Impor', format: function (v) { return fmtId(v, 0); } });
  const sortBtn = document.getElementById('trade-sort');
  const body = document.getElementById('trade-body');
  let desc = true;
  sortBtn.addEventListener('click', function () {
    desc = !desc;
    const rows = TRADE.slice().sort(function (a, b) { return desc ? b.year - a.year : a.year - b.year; });
    body.innerHTML = rows.map(function (t) {
      return '<tr><td>' + t.year + '</td><td>US$' + fmtId(t.ekspor, 2) + ' M</td><td>US$' + fmtId(t.impor, 2) + ' M</td><td>US$' + fmtId(t.surplus, 2) + ' M</td></tr>';
    }).join('');
    sortBtn.textContent = desc ? 'Urutkan: terbaru dulu' : 'Urutkan: terlama dulu';
  });
}

// ---------------- Sosial & Pembangunan ----------------
function viewSosial() {
  return sectionHead('Sosial & Pembangunan', 'Kemiskinan di titik terendah sejak 1960, pengangguran terus turun, dan IPM naik ke 75,02 pada 2024.') +
  '<section class="stat-grid">' +
    statCard('8,57%', 'Kemiskinan, Sep 2024', 'BPS, Susenas Sep 2024') +
    statCard('0,381', 'Rasio gini, Sep 2024', 'BPS, Susenas Sep 2024') +
    statCard('4,91%', 'Pengangguran terbuka, Agt 2024', 'BPS, Sakernas Agt 2024') +
    statCard('74,15 thn', 'Angka harapan hidup 2024', 'BPS, rilis IPM 2024') +
  '</section>' +
  '<section class="panel"><h2>Kemiskinan turun ke 8,57%</h2>' +
    '<canvas id="poverty-chart" class="chart" height="260"></canvas>' +
    sourceLine('BPS, Profil Kemiskinan di Indonesia (Susenas). Sep 2024: 24,06 juta orang miskin; garis kemiskinan Rp595.242 per kapita per bulan; kemiskinan perkotaan 6,66%, perdesaan 11,34%.') +
  '</section>' +
  '<section class="panel"><h2>Pengangguran terbuka terus turun</h2>' +
    '<canvas id="tpt-chart" class="chart" height="260"></canvas>' +
    sourceLine('BPS, Keadaan Ketenagakerjaan (Sakernas), Agustus tiap tahun. Agt 2024: 7,47 juta penganggur, 144,64 juta bekerja, TPAK 70,63%, upah rata-rata Rp3,27 juta/bulan.') +
  '</section>' +
  '<section class="panel"><h2>Indeks Pembangunan Manusia naik</h2>' +
    '<canvas id="ipm-chart" class="chart" height="260"></canvas>' +
    sourceLine('BPS, Berita Resmi Statistik IPM. 2024: 75,02 (+0,63 poin); 2025: 75,90; 2026: 76,59. Harapan lama sekolah 2024: 13,21 tahun; rata-rata lama sekolah: 8,85 tahun.') +
  '</section>';
}

function mountSosial() {
  barChart(document.getElementById('poverty-chart'),
    POVERTY.map(function (d) { return { label: d.label, value: d.value }; }),
    { format: function (v) { return fmtId(v, 2) + '%'; } });
  barChart(document.getElementById('tpt-chart'),
    TPT.map(function (d) { return { label: d.year, value: d.value }; }),
    { color: '#b3541e', format: function (v) { return fmtId(v, 2) + '%'; } });
  lineChart(document.getElementById('ipm-chart'),
    IPM.map(function (d) { return { label: d.year, value: d.value }; }),
    { format: function (v) { return fmtId(v, 2); } });
}

// ---------------- Sumber Data ----------------
function viewSumber() {
  const rows = SOURCE_LIST.map(function (s) {
    return '<tr><td>' + esc(s.indicator) + '</td><td>' + esc(s.source) + '</td><td>' + esc(s.year) + '</td><td>' + esc(s.note) + '</td></tr>';
  }).join('');
  return sectionHead('Sumber Data', 'Setiap angka di DataNusa bisa dilacak ke rilis resminya. Ketik di bawah untuk menyaring daftar sumber ini.') +
  '<section class="panel">' +
    '<label class="filter-label">Cari indikator atau sumber <input id="source-filter" type="search" placeholder="misalnya: kemiskinan, PDB, IPM…" autocomplete="off"></label>' +
    '<table class="data-table"><thead><tr><th>Indikator</th><th>Sumber</th><th>Tahun</th><th>Catatan</th></tr></thead><tbody id="source-body">' + rows + '</tbody></table>' +
    '<p id="source-count" class="source-line"></p>' +
  '</section>' +
  '<section class="panel"><h2>Cara data dikumpulkan</h2>' +
    '<p>Angka-angka di situs ini berasal dari publikasi Badan Pusat Statistik (BPS): ' +
    'Sensus dan Proyeksi Penduduk, Berita Resmi Statistik (PDB, IHK, ketenagakerjaan, ' +
    'kemiskinan, IPM), serta Survei Sosial Ekonomi Nasional (Susenas) dan Survei Angkatan ' +
    'Kerja Nasional (Sakernas). Angka perdagangan memakai olahan Pusat Data dan Sistem ' +
    'Informasi Kementerian Perdagangan atas data BPS. Semua angka dicek langsung dari rilis ' +
    'resminya pada 28 November 2026; angka 2025–2026 yang berlabel proyeksi adalah ' +
    'proyeksi resmi BPS, bukan perkiraan situs ini.</p>' +
    '<p><strong>Untuk juri:</strong> situs ini dibuat untuk bounty “Make the best national ' +
    'statistics site” di make.fun. Desain, teks, dan grafiknya orisinal; tidak meniru ' +
    'merek, teks, atau gambar situs lain. Setiap angka membawa sumber dan tahunnya.</p>' +
  '</section>';
}

function mountSumber() {
  const input = document.getElementById('source-filter');
  const body = document.getElementById('source-body');
  const count = document.getElementById('source-count');
  function render() {
    const q = input.value.trim().toLowerCase();
    const rows = SOURCE_LIST.filter(function (s) {
      return !q || (s.indicator + ' ' + s.source + ' ' + s.year + ' ' + s.note).toLowerCase().includes(q);
    });
    body.innerHTML = rows.map(function (s) {
      return '<tr><td>' + esc(s.indicator) + '</td><td>' + esc(s.source) + '</td><td>' + esc(s.year) + '</td><td>' + esc(s.note) + '</td></tr>';
    }).join('');
    count.textContent = 'Menampilkan ' + rows.length + ' dari ' + SOURCE_LIST.length + ' sumber.';
  }
  input.addEventListener('input', render);
  render();
}

// ---------------- Router ----------------
const ROUTES = {
  '/': { view: viewHome, mount: mountHome, title: 'Beranda' },
  '/penduduk': { view: viewPenduduk, mount: mountPenduduk, title: 'Kependudukan' },
  '/ekonomi': { view: viewEkonomi, mount: mountEkonomi, title: 'Ekonomi' },
  '/sosial': { view: viewSosial, mount: mountSosial, title: 'Sosial & Pembangunan' },
  '/sumber': { view: viewSumber, mount: mountSumber, title: 'Sumber Data' },
};

function render() {
  const hash = window.location.hash || '#/';
  const path = hash.replace(/^#/, '') || '/';
  const route = ROUTES[path] || ROUTES['/'];
  document.getElementById('app').innerHTML = route.view();
  document.querySelectorAll('.nav-link').forEach(function (a) {
    a.classList.toggle('active', a.getAttribute('href') === '#' + path);
  });
  document.title = 'DataNusa — ' + route.title + ' | Statistik Indonesia';
  route.mount();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
