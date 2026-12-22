
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Pernikahan Alya &amp; Raka</title>
<meta name="claude:search" content="Undangan pernikahan digital bergaya editorial dengan ilustrasi siluet dan untaian melati. Tamu membuka sampul, membaca kisah pasangan, melihat jadwal, lokasi, galeri, dan info hadiah. Contoh template dengan data fiktif.">
<!-- BAGIKAN LINK: ganti 4 baris di bawah untuk tiap pelanggan. og:image sebaiknya URL lengkap (https://domain-anda/...) -->
<meta name="description" content="Undangan pernikahan Alya &amp; Raka, Sabtu 17 April 2027.">
<meta property="og:title" content="Undangan Pernikahan Alya &amp; Raka">
<meta property="og:description" content="Sabtu, 17 April 2027. Kami menantikan kehadiran Anda.">
<meta property="og:image" content="assets/images/og-image.jpg">
<meta property="og:type" content="website">
<meta property="og:locale" content="id_ID">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#f4f5ef">
<link rel="preload" as="image" href="assets/images/foto-halaman-depan.jpg">
<link rel="stylesheet" href="style.css">
</head>

<!-- ############################################################
     BAGIAN C  -  SUSUNAN HALAMAN
     ############################################################ -->

<body class="is-locked">
<noscript><p class="noscript">Undangan ini membutuhkan JavaScript. Silakan aktifkan lalu muat ulang halaman.</p></noscript>

<!-- ==========================================================
     1. SAMPUL
     Ganti isinya di data: 1. SAMPUL
     ========================================================== -->
<header class="cover" id="cover" aria-label="Sampul undangan">
  <img class="cover__photo" id="coverPhoto" decoding="async" alt="" fetchpriority="high">
  <div class="cover__shade"></div>
  <div class="ronce ronce--cover-l" data-ronce="2" aria-hidden="true"></div>
  <div class="ronce ronce--cover" data-ronce="2" aria-hidden="true"></div>
  <p class="cover__kind">Undangan Pernikahan</p>
  <div class="cover__body">
    <h1 class="names names--cover" data-names></h1>
    <p class="cover__date" data-date="long"></p>
    <div class="cover__guest">
      <p>Kepada Yth. Bapak/Ibu/Saudara/i</p>
      <p class="cover__name" id="guestName">Tamu Undangan</p>
    </div>
    <button type="button" class="btn btn--light" id="openBtn">Buka Undangan</button>
  </div>
</header>

<!-- ==========================================================
     FOTO SISI KIRI (khusus laptop)
     Ganti isinya di data: memakai foto sampul
     ========================================================== -->
<aside class="panel" aria-hidden="true">
  <img id="panelPhoto" alt="">
  <div class="panel__text">
    <p class="names names--panel" data-names></p>
    <p data-date="long"></p>
  </div>
</aside>

<main class="page" id="page" inert>

  <!-- ==========================================================
     2. PEMBUKA
     Ganti isinya di data: 2. PEMBUKA
     ========================================================== -->
  <section class="intro" id="intro">
    <p class="intro__greet" data-text="intro.greeting"></p>
    <h2 class="intro__headline" data-text="intro.headline" tabindex="-1"></h2>
    <figure class="frame frame--arch">
      <img class="reveal" data-img="intro.photo" alt="Foto kedua mempelai" decoding="async" loading="lazy">
    </figure>
    <p class="intro__stamp" data-date="stack"></p>
    <p class="intro__names" data-names></p>
    <p class="intro__text" data-text="intro.text"></p>
    <blockquote class="quote" data-if="intro.quote">
      <p data-text="intro.quote"></p>
      <cite data-text="intro.quoteSource"></cite>
    </blockquote>
  </section>

  <!-- ==========================================================
     3. MEMPELAI
     Ganti isinya di data: 3. MEMPELAI
     ========================================================== -->
  <section class="couple" id="mempelai" aria-labelledby="coupleTitle">
    <h2 class="title" id="coupleTitle" data-text="titles.couple">Kedua Mempelai</h2>
    <div id="profiles"></div>
  </section>

  <!-- ==========================================================
     4. CERITA
     Ganti isinya di data: 4. CERITA
     ========================================================== -->
  <section class="story" id="cerita" aria-labelledby="storyTitle">
    <h2 class="title" id="storyTitle" data-text="titles.story">Kisah Kami</h2>
    <p class="lead" data-text="titles.storyLead">Seperti ronce melati: satu demi satu, dirangkai pelan-pelan.</p>
    <ol class="thread" id="stories"></ol>
  </section>

  <!-- ==========================================================
     5. HITUNG MUNDUR
     Ganti isinya di data: 0. UMUM (weddingDate)
     ========================================================== -->
  <section class="count" id="hitung" aria-labelledby="countTitle">
    <h2 class="count__title" id="countTitle" data-text="titles.count">Menuju hari bahagia</h2>
    <div class="count__clock" id="clock" role="timer" aria-live="off">
      <div class="count__days"><span id="cdD">0</span><small>hari</small></div>
      <div class="count__rest">
        <div><span id="cdH">00</span><small>jam</small></div>
        <div><span id="cdM">00</span><small>menit</small></div>
        <div><span id="cdS">00</span><small>detik</small></div>
      </div>
    </div>
    <p class="count__done" id="countDone" hidden></p>
    <p class="count__date" data-date="long"></p>
  </section>

  <!-- ==========================================================
     6. ACARA
     Ganti isinya di data: 6. ACARA
     ========================================================== -->
  <section class="events" id="acara" aria-labelledby="eventTitle">
    <h2 class="title" id="eventTitle" data-text="titles.events">Rangkaian Acara</h2>
    <div id="events"></div>
  </section>

  <!-- ==========================================================
     7. LOKASI
     Ganti isinya di data: 7. LOKASI
     ========================================================== -->
  <section class="place" id="lokasi" aria-labelledby="placeTitle">
    <h2 class="title" id="placeTitle" data-text="titles.place">Lokasi</h2>
    <div class="map" id="map"></div>
    <h3 class="place__name" data-text="location.name"></h3>
    <p class="place__addr" data-text="location.address"></p>
    <p class="place__dir" data-text="location.directions"></p>
    <div class="row">
      <a class="btn btn--dark" id="mapsBtn" target="_blank" rel="noopener noreferrer">Buka Google Maps</a>
      <button type="button" class="btn btn--line" id="copyAddr">Salin alamat</button>
    </div>
  </section>

  <!-- ==========================================================
     8. GALERI
     Ganti isinya di data: 8. GALERI
     ========================================================== -->
  <section class="gallery" id="galeri" aria-labelledby="galTitle">
    <h2 class="title" id="galTitle" data-text="titles.gallery">Galeri</h2>
    <p class="lead">Ketuk foto untuk melihat lebih dekat.</p>
    <div class="mosaic" id="mosaic"></div>
  </section>

  <!-- ==========================================================
     9. HADIAH
     Ganti isinya di data: 9. HADIAH
     ========================================================== -->
  <section class="gift" id="hadiah" aria-labelledby="giftTitle">
    <h2 class="title" id="giftTitle" data-text="titles.gift">Tanda Kasih</h2>
    <p class="lead" data-text="gift.message"></p>
    <div id="accounts"></div>
    <div class="ship" id="ship">
      <h3>Kirim hadiah</h3>
      <p class="ship__to"></p>
      <p class="ship__addr"></p>
      <button type="button" class="btn btn--line" id="copyShip">Salin alamat kirim</button>
    </div>
  </section>

  <!-- ==========================================================
     10. UCAPAN TAMU
     Ganti isinya di data: 10. UCAPAN TAMU
     ========================================================== -->
  <section class="wishes" id="ucapan" aria-labelledby="wishTitle">
    <h2 class="title" id="wishTitle" data-text="titles.wishes">Ucapan &amp; Doa</h2>
    <p class="lead" data-text="wishes.intro"></p>
    <form class="form" id="wishForm">
      <label for="wName">Nama</label>
      <input id="wName" name="name" maxlength="60" autocomplete="name" required>
      <fieldset>
        <legend>Kehadiran</legend>
        <label><input type="radio" name="att" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="att" value="Berhalangan"><span>Berhalangan</span></label>
        <label><input type="radio" name="att" value="Masih ragu"><span>Masih ragu</span></label>
      </fieldset>
      <label for="wMsg">Ucapan selamat</label>
      <textarea id="wMsg" name="msg" rows="4" maxlength="300" required></textarea>
      <button class="btn btn--dark" id="wSend">Kirim ucapan</button>
      <p class="form__note" id="wNote" role="status"></p>
    </form>
    <ul class="wishlist" id="wishList"></ul>
    <button type="button" class="btn btn--line" id="wMore" hidden>Lihat ucapan lainnya</button>
  </section>

  <!-- ==========================================================
     11. PENUTUP
     Ganti isinya di data: 11. PENUTUP
     ========================================================== -->
  <footer class="closing" id="penutup">
    <figure class="frame frame--arch">
      <img class="reveal" data-img="closing.photo" alt="Foto penutup kedua mempelai" loading="lazy">
    </figure>
    <div class="closing__body">
      <p class="closing__thanks" data-text="closing.thanks"></p>
      <p data-text="closing.text"></p>
      <p data-text="closing.signoff"></p>
      <p class="names names--closing" data-names></p>
      <p class="closing__date" data-date="long"></p>
      <p class="closing__family" data-text="closing.family"></p>
    </div>

    <!-- ==========================================================
     12. PEMBUAT UNDANGAN
     Ganti isinya di data: 12. PEMBUAT UNDANGAN
     ========================================================== -->
    <div class="maker" id="maker">
      <p data-text="maker.text"></p>
      <div class="maker__links">
        <a class="btn btn--line" id="mkTiktok" target="_blank" rel="noopener noreferrer"></a>
        <a class="btn btn--line" id="mkWa" target="_blank" rel="noopener noreferrer"></a>
      </div>
    </div>
  </footer>
</main>

<nav class="dock" id="dock" aria-label="Navigasi undangan" hidden>
  <a href="#mempelai">Mempelai</a>
  <a href="#cerita">Cerita</a>
  <a href="#acara">Acara</a>
  <a href="#galeri">Galeri</a>
  <a href="#hadiah">Hadiah</a>
  <a href="#ucapan">Ucapan</a>
</nav>

<button type="button" class="music" id="musicBtn" aria-pressed="false" hidden>
  <span class="music__bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
  <span class="music__icon" aria-hidden="true"></span>
</button>
<audio id="audio" loop preload="none"></audio>

<dialog class="lightbox" id="lightbox" aria-label="Pratinjau foto">
  <figure><img id="lbImg" alt=""><figcaption id="lbCap"></figcaption></figure>
  <button type="button" class="lb lb--close" id="lbClose">Tutup</button>
  <button type="button" class="lb lb--prev" id="lbPrev" aria-label="Foto sebelumnya">&#8249;</button>
  <button type="button" class="lb lb--next" id="lbNext" aria-label="Foto berikutnya">&#8250;</button>
</dialog>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<!-- DATA UNDANGAN: di bagian atas script.js -->
<script src="script.js"></script>
</body>
</html>
