// ===== EDIT FILE INI SAJA =====
// Semua foto  -> folder foto/   |  Lagu -> folder musik/
// Nama file harus sama persis (huruf besar/kecil ikut dihitung).
//
// halamanutama.jpg      halaman utama (sampul)
// mpllakilaki.jpg       foto mempelai laki-laki
// mplperempuan.jpg      foto mempelai perempuan
// bab1.jpg - bab15.jpg  Kisah Kami
//   (galeri memakai foto bab1 - bab15 yang sama)
// halamanterakhir.jpg   halaman penutup
// gilangard.jpg         banner pribadi (paling bawah)
// musik/cintaku.mp3     lagu undangan
const DATA = {
  // gambar desain bawaan
  desain: { mempelai:"mempelai.webp", folderBunga:"bunga/" },

  // teks undangan, bebas diubah
  teks: {
    salam: "Assalamu’alaikum Warahmatullahi Wabarakatuh",
    undangan: "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan putra-putri kami.",
    ayat: "Di antara tanda kebesaran Allah, Dia menciptakan pasangan untukmu dari jenismu sendiri agar kamu merasa tenteram, dan Dia menumbuhkan di antara kalian rasa cinta dan kasih sayang.",
    sumber: "Makna QS. Ar-Rum: 21",
    acara: "Insya Allah acara akan diselenggarakan pada:",
    penutup: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
    wassalam: "Wassalamu’alaikum Warahmatullahi Wabarakatuh"
  },

  // banner bisnis di paling bawah. foto: nama file di folder foto/. link: tujuan saat diketuk (WA/website).
  banner: { tampil:true, foto:"gilangard.jpg", link:"" },

  musik: { putar: "cintaku", daftar: { cintaku: "cintaku.mp3" } },

  // id = identitas bagian. tampil:false untuk menyembunyikan. latar = foto latar bagian itu.
  bagian: [
    { id:"sampul",     menu:"Utama",        tampil:true, latar:"" },
    { id:"pembuka",    menu:"Pembuka",      tampil:true, latar:"" },
    { id:"mempelai",   menu:"Mempelai",     tampil:true, latar:"" },
    { id:"cerita",     menu:"Kisah Kami",   tampil:true, latar:"" },
    { id:"galeri",     menu:"Galeri",       tampil:true, latar:"" },
    { id:"waktu",      menu:"Hari Bahagia", tampil:true, latar:"" },
    { id:"lokasi",     menu:"Lokasi",       tampil:true, latar:"" },
    { id:"konfirmasi", menu:"Konfirmasi",   tampil:true, latar:"" },
    { id:"hadiah",     menu:"Hadiah",       tampil:true, latar:"" },
    { id:"penutup",    menu:"Penutup",      tampil:true, latar:"" }
  ],

  sampul: { pria:"Rizky", wanita:"Fitria", tanggal:"14 . 02 . 2027",
     
    foto:"halamanutama.jpg",   
    kutipan:"Cinta bukan tentang menemukan seseorang, tetapi tentang memilih seseorang setiap hari." },

  mempelai: [
    { foto:"mpllakilaki.jpg", nama:"Rizky Pratama", ortu:"Putra dari Bapak Ahmad & Ibu Siti", instagram:"" },   // mempelai 1
    { foto:"mplperempuan.jpg", nama:"Fitria Anggraini", ortu:"Putri dari Bapak Budi & Ibu Rini", instagram:"" }    // mempelai 2
  ],

  // 15 cerita
  cerita: [
    { tahun:"2022", judul:"Pertemuan", isi:"Awalnya aku tidak pernah menyangka akan bertemu dengannya. Semua bermula dari sebuah perkenalan yang sederhana. Tanpa kusadari, seseorang yang awalnya asing perlahan mulai mendapatkan tempat tersendiri di hidupku.", foto:"bab1.jpg" },
    { tahun:"2022", judul:"Mulai Dekat", isi:"Setelah mulai saling mengenal, aku jadi semakin sering mencari alasan untuk bisa berbicara dengannya. Bahkan, hal-hal kecil seperti bercanda di sela-sela kesibukan sekolah pun terasa menyenangkan. Perlahan, kami bukan lagi dua orang asing.", foto:"bab2.jpg" },
    { tahun:"2022", judul:"Semakin Nyaman", isi:"Setelah semakin dekat di sekolah, kami mulai sesekali menghabiskan waktu bersama di luar jam pelajaran. Suatu malam, kami pergi ke sebuah kafe sederhana untuk menikmati minuman sambil bercerita tentang banyak hal. Dari pertemuan-pertemuan kecil itu, aku semakin merasa nyaman berada di dekatnya.", foto:"bab3.jpg" },
    { tahun:"2022", judul:"Perjalanan Pertama", isi:"Beberapa minggu kemudian, kami memutuskan menghabiskan waktu bersama dengan berjalan-jalan ke pusat kota. Kami mencoba beberapa tempat makan, mengambil foto, dan sesekali tertawa karena hal-hal kecil yang terjadi sepanjang perjalanan. Hari itu menjadi salah satu kenangan yang membuatku semakin yakin bahwa aku ingin terus mengenalnya.", foto:"bab4.jpg" },
    { tahun:"2023", judul:"Kenangan yang Tersimpan", isi:"Memasuki tahun berikutnya, semakin banyak hal yang kami lalui bersama. Dari merayakan ulang tahun sederhana, mengabadikan momen lewat foto, hingga saling menemani di hari-hari yang melelahkan. Aku mulai menyadari bahwa kenangan terbaik ternyata sering datang dari hal-hal sederhana bersamanya.", foto:"bab5.jpg" },
    { tahun:"2023", judul:"Mulai Mengerti", isi:"Tidak semua hari berjalan menyenangkan, terkadang kesibukan membuat kami sulit meluangkan waktu bersama. Ada kalanya kami berbeda pendapat dan saling diam karena hal-hal kecil. Namun, dari situ aku mulai belajar memahami dirinya dan bagaimana menjaga hubungan ini agar tetap baik.", foto:"bab6.jpg" },
    { tahun:"2024", judul:"Tetap Bersama", isi:"Memasuki tahun 2024, kehidupan mulai membawa kami pada kesibukan masing-masing. Waktu bersama tidak lagi sebanyak dulu, tetapi kami berusaha tetap saling memberi kabar dan meluangkan waktu di tengah aktivitas. Aku mulai memahami bahwa hubungan bukan hanya tentang kebersamaan, tetapi juga tentang saling mengerti.", foto:"bab7.jpg" },
    { tahun:"2024", judul:"Langkah Baru", isi:"Tahun itu menjadi awal dari banyak perubahan dalam hidup kami. Setelah melewati masa-masa sekolah, kami mulai sibuk mengejar tujuan masing-masing dan mencoba mengenal dunia yang lebih luas. Meski keadaan tidak lagi sama seperti dulu, aku tetap ingin dia menjadi bagian dari setiap langkah yang kujalani.", foto:"bab8.jpg" },
    { tahun:"2025", judul:"Saat Kami Mulai Menjauh", isi:"Tahun itu menjadi salah satu masa tersulit bagi kami. Kesalahpahaman kecil perlahan berubah menjadi pertengkaran, pesan-pesan yang dulu selalu dibalas kini sering dibiarkan begitu saja. Malam itu kami duduk bersebelahan, tetapi rasanya ada jarak yang belum pernah sejauh itu di antara kami.", foto:"bab9.jpg" },
    { tahun:"2025", judul:"Hampir Kehilangan", isi:"Ada masa ketika kami sama-sama lelah mempertahankan hubungan ini. Aku sempat berpikir mungkin semuanya memang harus berakhir, sementara dia mulai terbiasa menjalani hari tanpa kehadiranku. Namun, di tengah keheningan itu, kami sebenarnya masih menyimpan banyak hal yang belum sempat diselesaikan.", foto:"bab10.jpg" },
    { tahun:"2025", judul:"Kami Memilih Bertahan", isi:"Setelah beberapa hari saling diam, akhirnya dia menghubungiku lebih dulu dan mengajakku bertemu. Malam itu kami duduk berdua, membicarakan semua hal yang selama ini hanya dipendam masing-masing; ada air mata, permintaan maaf, dan ketakutan kehilangan yang akhirnya kami akui. Untuk pertama kalinya, kami sadar bahwa saling mencintai saja tidak cukup jika tidak mau saling memahami.", foto:"bab11.jpg" },
    { tahun:"2026", judul:"Mulai Serius", isi:"Setelah melewati banyak pertengkaran dan hampir kehilangan satu sama lain, hubungan kami perlahan berubah menjadi lebih dewasa. Kali ini, kami tidak lagi hanya membicarakan kapan bisa bertemu, tetapi juga tentang cita-cita, pekerjaan, keluarga, dan kehidupan yang ingin kami bangun bersama. Aku mulai yakin bahwa dia bukan hanya seseorang yang ingin kutemani hari ini, tetapi juga seseorang yang ingin kuperjuangkan untuk masa depan.", foto:"bab12.jpg" },
    { tahun:"2026", judul:"Sebuah Janji", isi:"Suatu sore, kami duduk bersama membicarakan sesuatu yang dulu hanya menjadi angan-angan. Kami mulai menghitung langkah, memikirkan kesiapan, dan menyisihkan sedikit demi sedikit untuk mewujudkan kehidupan bersama. Aku tahu perjalanan kami belum selesai, tetapi kali ini kami tidak lagi sekadar berharap, kami mulai benar-benar mempersiapkannya.", foto:"bab13.jpg" },
    { tahun:"2026", judul:"Restu Dua Keluarga", isi:"Hari yang selama ini kami bicarakan akhirnya tiba. Aku datang bersama keluargaku untuk bertemu keluarganya, membawa niat baik yang sudah lama kami persiapkan; ada rasa gugup ketika kedua keluarga mulai duduk bersama dan membicarakan masa depan kami.", foto:"bab14.jpg" },
    { tahun:"", judul:"", isi:"", foto:"bab15.jpg" }
  ],

  // Galeri memakai foto Kisah Kami. Urutan / pilihan boleh diubah.
  galeri: Array.from({length:15}, (_, i) => `bab${i+1}.jpg`),

  // format tanggal: "2027-01-31T09:00:00+07:00"
  waktu: { judul:"Menuju Hari Bahagia", target:"2027-02-14T09:00:00+07:00" },

  // maps: nama tempat + alamat, atau koordinat "2.98,99.61"
  lokasi: [
    { acara:"Akad Nikah", nama:"Masjid Istiqlal", alamat:"Jl. Taman Wijaya Kusuma, Jakarta Pusat", jam:"09.00 - 10.00 WIB", foto:"", maps:"Masjid Istiqlal Jakarta" },
    { acara:"Resepsi",    nama:"Balai Kartini", alamat:"Jl. Gatot Subroto, Jakarta Selatan", jam:"11.00 - 14.00 WIB", foto:"", maps:"Balai Kartini Jakarta" }
  ],

  whatsapp: "",        // 628xxxxxxxxxx
  // RESET KOMENTAR: naikkan versiReset (1 -> 2), komentar lama di HP tamu tidak tampil lagi
  komentar: { versiReset: 1, awal: [ /* { nama:"Nama", pesan:"Selamat!" } */ ] },
  urlKomentar: "",     // link Web App Google Apps Script

  bank: [
    { bank:"", nomor:"", atasNama:"", logo:"" },
    { bank:"", nomor:"", atasNama:"", logo:"" }
  ],

  
  penutup: { judul:"Terima Kasih", pesan:"", foto:"halamanterakhir.jpg" }
};

// ===== MESIN UNDANGAN (tidak perlu diubah) =====
const $ = (s, el=document) => el.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const aman = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const isi = (t, kosong) => t ? aman(t) : `<span class="kosong">${kosong}</span>`;
const alamatFile = f => /^(https?:|data:)/.test(f) ? f : 'foto/' + encodeURI(f);
const bingkai = (f, label, kelas='') => `<div class="bingkai ${kelas}"><span>${label}</span>${f ? `<img src="${aman(alamatFile(f))}" alt="${label}" loading="lazy" onerror="this.remove()">` : ''}</div>`;
const judul = (t, sub='') => `<h2>${t}</h2>${sub ? `<p>${sub}</p>` : ''}`;
const D = DATA, S = D.sampul, P = D.penutup;
const tgl = D.waktu.target ? new Date(D.waktu.target) : null;

const hias = '<div class="hias">♡</div>';
const isiBagian = {
  sampul: () => `${S.foto ? `<img class="latar-foto" src="${aman(alamatFile(S.foto))}" alt="">` : ''}
    <div class="teks"><p class="atas">The Wedding Of</p><h1>${aman(S.pria)} &amp; ${aman(S.wanita)}</h1></div>
    <div class="teks"><p class="tanggal">${aman(S.tanggal)}</p><p class="kutip">“${aman(S.kutipan)}”</p></div>`,
  pembuka: () => `<p><b>${aman(D.teks.salam)}</b></p><p>${aman(D.teks.undangan)}</p>${hias}<p><i>“${aman(D.teks.ayat)}”</i></p><p>${aman(D.teks.sumber)}</p>`,
  mempelai: () => `<img class="desain" src="${D.desain.mempelai}" alt="Mempelai: ${D.mempelai.map(m => aman(m.nama)).join(' dan ')}">` +
    D.mempelai.map((m,i) => m.foto ? `<img class="slot oval${i+1}" src="${aman(alamatFile(m.foto))}" alt="${aman(m.nama)}">` : '').join(''),
  cerita: () => judul('Kisah Kami','Geser ke samping atau tekan tombol') + `<div id="geser" tabindex="0">${D.cerita.map((c,i) => `<article class="kartu">
    ${bingkai(c.foto,'Foto cerita '+(i+1))}<b>${isi(c.tahun,'Tahun')}</b><h3>${isi(c.judul,'Judul cerita')}</h3><p>${isi(c.isi,'Tulis cerita di sini…')}</p></article>`).join('')}</div>
    <div class="kendali"><button data-arah="-1" aria-label="Cerita sebelumnya">‹</button><b id="nomor">1 / ${D.cerita.length}</b><button data-arah="1" aria-label="Cerita berikutnya">›</button></div><p><i>“Kisah kami berlanjut ke bab yang paling indah.”</i></p>`,
  galeri: () => judul('Galeri Kami','Ketuk foto untuk memperbesar') + `<div class="grid">${D.galeri.map((f,i) => bingkai(f,'Galeri '+(i+1))).join('')}</div>`,
  waktu: () => judul(aman(D.waktu.judul)) + `<div class="hitung">${['Hari','Jam','Menit','Detik'].map(n => `<div><b>00</b>${n}</div>`).join('')}</div>
    <p>${tgl ? tgl.toLocaleDateString('id-ID',{dateStyle:'long'}) : 'Tanggal belum diisi'}</p>`,
  lokasi: () => judul('Location') + `<p>${aman(D.teks.acara)}</p>` + D.lokasi.map(l => { const q = encodeURIComponent(l.maps); return `<article class="kartu">
    <h3>${aman(l.acara)}</h3>${bingkai(l.foto,'Foto tempat','lebar')}<b>${isi(l.nama,'Nama tempat')}</b><p>${isi(l.alamat,'Alamat lengkap')}<br>${isi(l.jam,'Jam acara')}</p>
    ${l.maps ? `<iframe title="Peta ${aman(l.acara)}" loading="lazy" src="https://www.google.com/maps?q=${q}&output=embed"></iframe><a class="tombol" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Buka di Google Maps</a>` : bingkai('','Google Maps','lebar')}</article>`; }).join(''),
  konfirmasi: () => judul('Konfirmasi Kehadiran','Mohon isi form berikut') + `<form id="rsvp"><input name="nama" required placeholder="Nama lengkap"><select name="hadir" required aria-label="Kehadiran"><option value="">Apakah akan hadir?</option><option>Hadir</option><option>Tidak bisa hadir</option></select><input name="pesan" maxlength="300" placeholder="Ucapan &amp; doa (opsional)"><button class="tombol">Kirim Konfirmasi</button><p role="status"></p></form><h3>Ucapan Tamu</h3><div id="komentar"></div>`,
  hadiah: () => judul('Hadiah Pernikahan','Bagi yang ingin memberikan hadiah') + D.bank.map(b => `<article class="kartu">
    ${bingkai(b.logo,'Logo bank','logo')}<b>${isi(b.bank,'Nama bank')}</b><h3>${isi(b.nomor,'Nomor rekening')}</h3><p>a.n. ${isi(b.atasNama,'Nama pemilik')}</p>
    ${b.nomor ? `<button class="tombol" data-salin="${aman(b.nomor)}">Salin nomor</button>` : ''}</article>`).join('') + `<p>Terima kasih atas doa dan hadiah yang diberikan ♡</p>`,
  penutup: () => `${P.foto ? `<img class="latar-foto" src="${aman(alamatFile(P.foto))}" alt="">` : ''}
    <div class="teks"><h2 class="makasih">${aman(P.judul)}</h2><p class="pesan">${aman(D.teks.penutup)}</p>${P.pesan ? `<p class="pesan">${aman(P.pesan)}</p>` : ''}<p class="pesan"><b>${aman(D.teks.wassalam)}</b></p></div>
    <div class="teks"><p class="atas">Kami yang berbahagia</p><h2 class="nama">${aman(S.pria)} &amp; ${aman(S.wanita)}</h2></div>`
};

// Bunga dipasang oleh kode di setiap bagian, di atas foto, jadi tidak tertutup atau hilang.
// Bunga bawah = cermin bunga atas, jadi di batas halaman menyambung tanpa garis.
const bunga = ['kiri-atas','kanan-atas','kiri-bawah','kanan-bawah'].map(n => `<img class="bunga ${n}" src="${D.desain.folderBunga}${n.replace('bawah','atas')}.webp" alt="">`).join('');
const aktifkan = D.bagian.filter(b => b.tampil || b.id === 'penutup');
$('main').innerHTML = aktifkan.map(b => `<section id="${b.id}"${b.latar ? ` class="berlatar" style="--latar:url('${aman(alamatFile(b.latar))}')"` : ''}>${b.id === 'sampul' ? '' : bunga}${isiBagian[b.id]()}</section>`).join('');

// MUSIK: panggil putarMusik("nama") sesuai daftar di data.js
const audio = new Audio(); audio.loop = true;
const tMusik = $('#musik');
// Tombol musik: tekan sekali mati, tekan lagi hidup.
audio.onplay = audio.onpause = () => {
  const hidup = !audio.paused;
  tMusik.textContent = hidup ? '❚❚' : '♪';
  tMusik.classList.toggle('main', hidup);
  tMusik.setAttribute('aria-label', hidup ? 'Matikan musik' : 'Hidupkan musik');
};
audio.onerror = () => { tMusik.textContent = '✕'; tMusik.title = 'File lagu tidak ditemukan di folder musik/'; };
function putarMusik(nama = D.musik.putar) {
  const file = D.musik.daftar[nama];
  if (!file) return;
  if (audio.dataset.nama !== nama) { audio.src = 'musik/' + encodeURI(file); audio.dataset.nama = nama; }
  audio.play().catch(() => {});
}
function stopMusik() { audio.pause(); }
tMusik.onclick = () => audio.paused ? putarMusik(audio.dataset.nama) : stopMusik();

document.documentElement.classList.add('tutup');
$('#buka').onclick = e => { document.documentElement.classList.remove('tutup'); e.target.remove(); const c = $('#sampul'); if (c) { c.classList.add('keluar'); setTimeout(() => c.remove(), 1200); }
  document.documentElement.classList.add('dibuka'); tMusik.hidden = false; putarMusik(); scrollTo({top:0, behavior:'instant'}); };

const geser = $('#geser');
if (geser) {
  const posisi = () => Math.round(geser.scrollLeft / geser.clientWidth);
  geser.onscroll = () => $('#nomor').textContent = `${posisi()+1} / ${D.cerita.length}`;
  $$('[data-arah]').forEach(t => t.onclick = () => geser.scrollTo({left:(posisi() + +t.dataset.arah) * geser.clientWidth, behavior:'smooth'}));
}
document.addEventListener('click', e => {
  const foto = e.target.closest('.grid img'), salin = e.target.dataset.salin;
  if (foto) { $('#besar img').src = foto.src; $('#besar').showModal(); }
  if (salin) navigator.clipboard.writeText(salin).then(() => e.target.textContent = 'Tersalin');
});

if ($('.hitung')) {
  const detak = () => { let d = tgl ? Math.max(0, Math.floor((tgl - Date.now())/1000)) : 0;
    [86400,3600,60,1].forEach((n,i) => { $$('.hitung b')[i].textContent = String(Math.floor(d/n)).padStart(2,'0'); d %= n; }); };
  detak(); setInterval(detak, 1000);
}

let ucapan = [];
const tampil = () => { const k = $('#komentar'); if (k) k.innerHTML = ucapan.slice().reverse().map(u => `<div><b>${aman(u.nama)}</b><br>${aman(u.pesan)}</div>`).join('') || '<div>Belum ada ucapan.</div>'; };
async function kirim(nama, pesan) {
  if (D.urlKomentar) { const r = await fetch(D.urlKomentar, {method:'POST', body:JSON.stringify({nama,pesan})}); if (!r.ok) throw 0; ucapan = await r.json(); }
  else { ucapan.push({nama,pesan}); localStorage.setItem(KUNCI, JSON.stringify(ucapan)); }
  tampil();
}
const KUNCI = 'ucapan-v' + D.komentar.versiReset;
function resetKomentar() { try { localStorage.removeItem(KUNCI); } catch {} ucapan = [...D.komentar.awal]; tampil(); }
(async () => {
  try {
    ucapan = D.urlKomentar ? await (await fetch(D.urlKomentar)).json()
      : JSON.parse(localStorage.getItem(KUNCI) || 'null') || [...D.komentar.awal];
  } catch { ucapan = [...D.komentar.awal]; }
  tampil();
})();
if ($('#rsvp')) $('#rsvp').onsubmit = async e => {
  e.preventDefault(); const f = e.target, d = new FormData(f), s = $('[role=status]', f), nama = d.get('nama'), pesan = d.get('pesan');
  if (D.whatsapp) window.open(`https://wa.me/${D.whatsapp}?text=` + encodeURIComponent(`Konfirmasi Kehadiran\nNama: ${nama}\nKehadiran: ${d.get('hadir')}\nUcapan: ${pesan || '-'}`), '_blank');
  try { await kirim(nama, `${d.get('hadir')}${pesan ? ' · ' + pesan : ''}`); f.reset(); s.textContent = 'Terima kasih atas konfirmasinya!'; }
  catch { s.textContent = 'Konfirmasi gagal dikirim, coba lagi.'; }
};

// BANNER BISNIS
if (D.banner.tampil) {
  const b = D.banner, el = document.createElement(b.link ? 'a' : 'div');
  el.id = 'banner';
  if (b.link) { el.href = b.link; el.target = '_blank'; el.rel = 'noopener'; }
  el.innerHTML = b.foto ? `<img src="${aman(alamatFile(b.foto))}" alt="Banner informasi">` : '<span>Banner informasi</span>';
  $('main').append(el);
}

// Foto yang belum ada: sembunyikan, jangan tampil ikon rusak
function cekFoto(img) {
  if (img.closest('#banner')) img.closest('#banner').innerHTML = '<span>Banner informasi</span>';
  else img.remove();
}
$$('main img').forEach(img => { img.addEventListener('error', () => cekFoto(img)); if (img.complete && !img.naturalWidth && img.loading !== 'lazy') cekFoto(img); });
