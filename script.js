/* DATA UNDANGAN: semua isi diubah di bagian atas file ini. */
window.WEDDING_DATA = {
  // Ganti foto: timpa file foto dengan nama yang sama.
  /* ==================================================
     PENGATURAN UMUM, TANGGAL & JUDUL
     ================================================== */
  titles: {                          // judul tiap bagian
    couple: "Kedua Mempelai",
    story: "Kisah Kami",
    storyLead: "Seperti ronce melati: satu demi satu, dirangkai pelan-pelan.",
    count: "Menuju hari bahagia",
    events: "Rangkaian Acara",
    place: "Lokasi",
    gallery: "Galeri",
    gift: "Tanda Kasih",
    wishes: "Ucapan & Doa"
  },
  weddingDate: "2027-04-17",        // tanggal utama
  countdownTime: "08:00",           // jam yang dituju hitung mundur
  utcOffset: "+07:00",              // WIB +07:00 Â· WITA +08:00 Â· WIT +09:00
  timezoneLabel: "WIB",
  defaultGuest: "Tamu Undangan",    // tampil bila link tanpa ?to=Nama,

  /* ---------- Label nama file di atas foto ----------
     true  : nama tampil di pojok tiap foto, untuk memudahkan mengganti
     false : WAJIB dipakai sebelum link dikirim ke tamu          */
  showPhotoLabels: false,

  /* ==================================================
     HALAMAN DEPAN (SAMPUL)
     Foto: mempelaipriahalamanutama.png
     ================================================== */
  cover: {
    // taruh foto di sini
    photo: "mempelaipriahalamanutama.png",
    photoPosition: "50% 40%"        // titik fokus foto (kiri-kanan atas-bawah)
  },

  /* ==================================================
     PEMBUKA & AYAT
     Foto: mempelaihalaman2.png
     ================================================== */
  intro: {
    // taruh foto di sini
    photo: "mempelaihalaman2.png",
    greeting: "Assalamuâ€™alaikum warahmatullahi wabarakatuh",
    headline: "Dua jalan yang lama berjalan sendiri, kini memilih satu arah pulang.",
    text: "Dengan memohon rahmat dan rida Allah Swt., kami bermaksud menyelenggarakan pernikahan kami. Kehadiran dan doa Bapak/Ibu/Saudara/i akan menjadi bagian yang kami kenang dari hari itu.",
    quote: "Di antara tanda-tanda kebesaran-Nya, Dia menciptakan pasangan dari jenismu sendiri agar kamu merasa tenteram kepadanya, dan Dia menjadikan di antaramu kasih serta sayang.",
    quoteSource: "QS. Ar-Rum: 21, terjemahan bebas"
  },

  /* ==================================================
     MEMPELAI WANITA & PRIA
     Foto: mempelaihalaman3.png / mempelaihalaman4.png
     ================================================== */
  brideFirst: true,                 // true: mempelai wanita disebut lebih dulu
  bride: {
    // taruh foto di sini
    photo: "mempelaihalaman3.png",
    nickname: "Alya",
    fullName: "Alya Kirana Maheswari",
    childOrder: "Putri pertama",
    father: "Bapak Hendra Maheswara",
    mother: "Ibu Ratna Kusumawardani"
  },
  groom: {
    // taruh foto di sini
    photo: "mempelaihalaman4.png",
    nickname: "Raka",
    fullName: "Raka Pradipta Wiryawan",
    childOrder: "Putra kedua",
    father: "Bapak Agus Wiryawan",
    mother: "Ibu Sri Lestari"
  },

  /* ==================================================
     CERITA CINTA
     Foto: mempelaihalaman5.png sampai mempelaihalaman9.png
     ================================================== */
  stories: [
    {
      title: "Pertama bertemu",
      date: "Agustus 2021",
      photo: "mempelaihalaman5.png",
      text: "Sebuah kedai kopi kecil di Prawirotaman, satu meja yang terpaksa dibagi karena semua kursi penuh. Raka meminjam pengisi daya, Alya meminta imbalan: rekomendasi buku. Dua jam kemudian kopinya sudah dingin dan belum ada yang ingin pulang."
    },
    {
      title: "Awal kami",
      date: "Februari 2022",
      photo: "mempelaihalaman6.png",
      text: "Hujan turun selepas menonton pameran, payung hanya satu. Di bawahnya Raka bertanya apakah boleh mengantar pulang, bukan cuma malam itu. Alya menjawab sambil tertawa, lalu benar-benar memikirkannya sepanjang jalan."
    },
    {
      title: "Yang kami ingat",
      date: "Juli 2024",
      photo: "mempelaihalaman7.png",
      text: "Mendaki sejak pukul tiga pagi demi matahari terbit yang ternyata tertutup kabut. Kami menunggu, berbagi termos teh, dan menyadari bahwa menunggu bersama pun sudah terasa cukup."
    },
    {
      title: "Lamaran",
      date: "September 2026",
      photo: "mempelaihalman8.png",
      text: "Tanpa lampu dan tanpa penonton. Hanya meja makan di rumah, masakan Ibu, dan sebuah cincin yang sudah tiga minggu disimpan di saku jaket. Keesokan harinya, kedua keluarga duduk bersama."
    },
    {
      title: "Menuju selamanya",
      date: "April 2027",
      photo: "mempelaihalaman9.png",
      text: "Kini daftar tamu, ronce melati, dan jadwal gladi memenuhi hari-hari kami. Di antara semua itu, satu hal terasa paling tenang: kami sudah tahu dengan siapa ingin menua."
    }
  ],

  /* ==================================================
     ACARA: HARI, TANGGAL, JAM
     Tanggal ditulis TAHUN-BULAN-HARI, nama hari muncul otomatis
     ================================================== */
  events: [
    {
      name: "Akad Nikah",
      date: "2027-04-17",
      start: "08:00",
      end: "10:00",
      venue: "Pendopo Kayu Manis",
      address: "Jalan Kaliurang Km 12, Ngaglik, Sleman, Daerah Istimewa Yogyakarta",
      note: "Busana bernuansa putih atau hijau daun"
    },
    {
      name: "Resepsi Pernikahan",
      date: "2027-04-17",
      start: "11:00",
      end: "14:00",
      venue: "Pendopo Kayu Manis",
      address: "Jalan Kaliurang Km 12, Ngaglik, Sleman, Daerah Istimewa Yogyakarta",
      note: ""
    }
  ],

  /* ==================================================
     LOKASI & PETA
     ================================================== */
  location: {
    name: "Pendopo Kayu Manis",
    address: "Jalan Kaliurang Km 12, Ngaglik, Sleman, Daerah Istimewa Yogyakarta",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jalan+Kaliurang+Km+12+Sleman",
    mapsEmbedUrl: "",               // opsional: link "Sematkan peta" (https://www.google.com/maps/embed?...)
    directions: "Sekitar 25 menit dari Tugu Yogyakarta. Parkir tersedia di sisi timur pendopo."
  },

  /* ==================================================
     GALERI FOTO
     Foto: mempelaihalaman2.png sampai mempelaihalaman7.png
     ================================================== */
  gallery: [
    { src: "mempelaihalaman2.png", alt: "Alya dan Raka di bawah gapura berhias melati" },
    { src: "mempelaihalaman3.png", alt: "Senja di tepi laut" },
    { src: "mempelaihalaman4.png", alt: "Rangkaian melati" },
    { src: "mempelaihalaman5.png", alt: "Malam dengan lampu-lampu taman" },
    { src: "mempelaihalaman6.png", alt: "Berjalan di padang bunga" },
    { src: "mempelaihalaman7.png", alt: "Menatap langit bersama" }
  ],

  /* ==================================================
     HADIAH & REKENING
     ================================================== */
  gift: {
    message: "Doa restu Anda sudah lebih dari cukup. Bila ingin menitipkan tanda kasih, kami menerimanya dengan hati terbuka.",
    accounts: [                     // boleh lebih dari satu rekening
      { bank: "Bank Central Asia", number: "1234567890", holder: "Alya Kirana Maheswari" },
      { bank: "Bank Mandiri",      number: "0987654321", holder: "Raka Pradipta Wiryawan" }
    ],
    shipping: {                     // kosongkan address untuk menyembunyikan
      recipient: "Alya Kirana Maheswari",
      phone: "0812-0000-0000",
      address: "Jalan Melati Wetan No. 8, Baciro, Gondokusuman, Kota Yogyakarta 55225"
    }
  },

  /* ==================================================
     UCAPAN TAMU
     ================================================== */
  wishes: {
    enabled: true,
    // Tempel link Web App Google Apps Script di sini (lihat google-apps-script.js).
    // Kosong = mode contoh: ucapan hanya tersimpan di HP yang mengetik.
    endpoint: "",
    intro: "Tinggalkan doa dan ucapan selamat untuk kami."
  },

  /* ==================================================
     PENUTUP
     Foto: mempelaipriahalamanutama.png
     ================================================== */
  closing: {
    // taruh foto di sini
    photo: "mempelaipriahalamanutama.png",
    thanks: "Terima kasih sudah meluangkan waktu membaca kisah kami.",
    text: "Merupakan kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
    signoff: "Wassalamuâ€™alaikum warahmatullahi wabarakatuh",
    family: "Kami yang berbahagia, keluarga Maheswara dan keluarga Wiryawan"
  },

  /* ==================================================
     PEMBUAT UNDANGAN
     ================================================== */
  maker: {
    text: "Undangan ini dibuat dengan sepenuh hati. Ingin punya undangan seperti ini untuk hari bahagiamu? Yuk, ngobrol dulu.",
    tiktok: "gilangardiansyahreal",    // tanpa tanda @
    whatsapp: "6281274607068",         // awali 62, tanpa angka 0 sesudahnya
    whatsappMessage: "Halo, saya mau tanya soal undangan digital."
  },

  /* ==================================================
     MUSIK
     File: assets/audio/music.mp3
     ================================================== */
  music: {
    src: "assets/audio/music.mp3",  // "" = tanpa musik
    title: "Waltz untuk Alya",
    volume: 0.55
  }
};

/* Mencatat nama file foto untuk label (showPhotoLabels). */
window.PHOTO_NAMES = {};
(function walk(o) {
  for (var k in o) {
    var v = o[k];
    if (typeof v === "string" && v.indexOf("assets/images/") === 0) window.PHOTO_NAMES[v] = v;
    else if (v && typeof v === "object") walk(v);
  }
})(window.WEDDING_DATA);

/* ============================================================
   Mesin undangan. Tidak perlu diubah untuk pelanggan baru;
   semua isi berasal dari wedding-data.js.
   Teks selalu dipasang lewat textContent (aman dari HTML).
   ============================================================ */
(function () {
  "use strict";
  var D = window.WEDDING_DATA || {};
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, D);
  }
  function str(v) { return v == null ? "" : String(v).trim(); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function add(parent, tag, cls, text) {
    if (!str(text)) return null;
    return parent.appendChild(el(tag, cls, str(text)));
  }
  function image(src, alt) {
    var i = el("img");
    i.loading = "lazy"; i.decoding = "async"; i.alt = alt || ""; i.src = src;
    i.addEventListener("error", function () {
      var box = i.closest(".shot");
      (box || i).remove();
    });
    return i;
  }

  function framed(src, alt, cls) {
    var f = el("figure", "frame " + cls), i = image(src, alt);
    i.className = "reveal"; f.appendChild(i);
    return f;
  }
  /* label nama foto, mis. "pt3" */
  function photoName(src) {
    var path = (window.PHOTO_NAMES && window.PHOTO_NAMES[src]) || src || "";
    return path.split("/").pop().replace(/\.[a-z0-9]+$/i, "");
  }
  function tag(box, src) {
    if (D.showPhotoLabels && box) box.appendChild(el("span", "tag", photoName(src)));
  }

  /* ---------- Tanggal (tidak bergantung zona waktu perangkat) ---------- */
  var HARI = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  var BULAN = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  function parts(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str(iso));
    if (!m) return null;
    var y = +m[1], mo = +m[2], d = +m[3];
    return { y: y, m: mo, d: d, hari: HARI[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()], bulan: BULAN[mo - 1] };
  }
  function longDate(iso) {
    var p = parts(iso);
    return p ? p.hari + ", " + p.d + " " + p.bulan + " " + p.y : "";
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var offset = str(D.utcOffset) || "+07:00";
  function moment(date, time) {
    var t = Date.parse(date + "T" + (str(time) || "00:00") + ":00" + offset);
    return isNaN(t) ? null : t;
  }

  /* ---------- Pasangan ---------- */
  var bride = D.bride || {}, groom = D.groom || {};
  var couple = D.brideFirst === false ? [groom, bride] : [bride, groom];
  var shortNames = couple.map(function (p) { return str(p.nickname) || str(p.fullName); }).filter(Boolean);
  var pairTitle = shortNames.join(" & ");

  /* ---------- Isi teks & gambar statis ---------- */
  $$("[data-text]").forEach(function (n) {
    var v = str(get(n.getAttribute("data-text")));
    if (v) n.textContent = v; else n.remove();
  });
  $$("[data-if]").forEach(function (n) { if (!str(get(n.getAttribute("data-if")))) n.remove(); });
  $$("[data-img]").forEach(function (n) {
    var v = str(get(n.getAttribute("data-img")));
    if (v) n.src = v;
    else (n.closest("figure") || n).remove();
  });
  $$("[data-names]").forEach(function (n) {
    n.textContent = "";
    shortNames.forEach(function (name, i) {
      if (i) { n.appendChild(document.createTextNode(" ")); n.appendChild(el("span", "amp", "&")); n.appendChild(document.createTextNode(" ")); }
      n.appendChild(el("span", "", name));
    });
  });
  var main = parts(D.weddingDate);
  $$("[data-date]").forEach(function (n) {
    if (!main) return n.remove();
    if (n.getAttribute("data-date") === "stack") {
      [pad(main.d), pad(main.m), String(main.y).slice(2)].forEach(function (s) { n.appendChild(el("span", "", s)); });
      n.setAttribute("aria-label", longDate(D.weddingDate));
    } else n.textContent = longDate(D.weddingDate);
  });
  if (pairTitle) document.title = "Pernikahan " + pairTitle;

  var cover = D.cover || {};
  [$("#coverPhoto"), $("#panelPhoto")].forEach(function (img) {
    if (str(cover.photo)) { img.src = cover.photo; img.style.objectPosition = cover.photoPosition || "50% 50%"; }
    else img.remove();
  });

  /* ---------- Nama tamu dari URL: ?to=Budi ---------- */
  var to = "";
  try { to = new URLSearchParams(location.search).get("to") || ""; } catch (e) {}
  to = to.replace(/\s+/g, " ").trim().slice(0, 80);
  $("#guestName").textContent = to || str(D.defaultGuest) || "Tamu Undangan";

  /* ---------- Profil ---------- */
  var profiles = $("#profiles");
  couple.forEach(function (p, i) {
    if (!str(p.fullName) && !str(p.nickname)) return;
    if (i && profiles.children.length) profiles.appendChild(el("div", "and", "&")).setAttribute("aria-hidden", "true");
    var a = el("article", "person" + (i ? " person--r" : ""));
    if (str(p.photo)) a.appendChild(framed(p.photo, "Foto " + (str(p.fullName) || str(p.nickname)), "frame--arch frame--person"));
    add(a, "h3", "person__nick", p.nickname);
    var info = a.appendChild(el("div", "person__info"));
    add(info, "p", "person__full", p.fullName);
    var parents = [str(p.father), str(p.mother)].filter(Boolean).join(" dan ");
    if (parents) add(info, "p", "person__parents", (str(p.childOrder) || (p === bride ? "Putri" : "Putra")) + " dari " + parents);
    profiles.appendChild(a);
  });

  /* ---------- Cerita ---------- */
  var stories = (D.stories || []).filter(function (s) { return s && (str(s.title) || str(s.text) || str(s.photo)); });
  if (!stories.length) $("#cerita").remove();
  else stories.forEach(function (s) {
    var li = el("li", "chapter");
    add(li, "p", "chapter__date", s.date);
    add(li, "h3", "", s.title);
    if (str(s.photo)) li.appendChild(framed(s.photo, s.title, "frame--story"));
    add(li, "p", "chapter__text", s.text);
    $("#stories").appendChild(li);
  });

  /* ---------- Acara ---------- */
  function calendarUrl(ev) {
    var s = moment(ev.date, ev.start);
    if (s == null || !str(ev.start)) return "";
    var e = moment(ev.date, ev.end) || s + 2 * 3600e3;
    var f = function (t) { return new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, ""); };
    return "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(str(ev.name) + " " + pairTitle) +
      "&dates=" + f(s) + "/" + f(e) +
      "&location=" + encodeURIComponent([str(ev.venue), str(ev.address)].filter(Boolean).join(", "));
  }
  var events = (D.events || []).filter(function (e) { return e && str(e.name); });
  if (!events.length) $("#acara").remove();
  else events.forEach(function (ev) {
    var box = el("article", "event"), inner = box.appendChild(el("div", "event__in"));
    add(inner, "h3", "", ev.name);
    var p = parts(ev.date);
    if (p) {
      add(inner, "p", "event__day", p.hari);
      add(inner, "p", "event__date", String(p.d));
      add(inner, "p", "event__month", p.bulan + " " + p.y);
    }
    if (str(ev.start)) {
      var t = str(ev.start).replace(":", ".") + " â€“ " + (str(ev.end) ? str(ev.end).replace(":", ".") : "selesai");
      add(inner, "p", "event__time", t + " " + str(D.timezoneLabel));
    }
    add(inner, "p", "event__venue", ev.venue);
    add(inner, "p", "event__addr", ev.address);
    add(inner, "p", "event__note", ev.note);
    var url = calendarUrl(ev);
    if (url) {
      var a = inner.appendChild(el("a", "btn btn--line", "Simpan ke kalender"));
      a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer";
    }
    $("#events").appendChild(box);
  });

  /* ---------- Lokasi ---------- */
  var loc = D.location || {};
  function safeUrl(u) { return /^https?:\/\//i.test(str(u)) ? str(u) : ""; }
  if (!str(loc.name) && !str(loc.address)) $("#lokasi").remove();
  else {
    var maps = safeUrl(loc.mapsUrl);
    if (maps) $("#mapsBtn").href = maps; else $("#mapsBtn").remove();
    if (str(loc.address)) $("#copyAddr").addEventListener("click", function () { copy(loc.address, "Alamat tersalin"); });
    else $("#copyAddr").remove();
    var embed = safeUrl(loc.mapsEmbedUrl);
    if (embed) {
      var f = el("iframe"); f.src = embed; f.loading = "lazy"; f.title = "Peta lokasi acara";
      $("#map").appendChild(f);
    } else drawMap($("#map"));
  }

  /* ---------- Galeri ---------- */
  var shots = (D.gallery || []).map(function (g) { return typeof g === "string" ? { src: g } : g; })
    .filter(function (g) { return g && str(g.src); });
  if (!shots.length) $("#galeri").remove();
  else {
    /* ritme editorial; pola berulang untuk jumlah foto berapa pun */
    var rhythm = ["a", "c", "c", "b"], n = shots.length;
    shots.forEach(function (g, i) {
      var k = rhythm[i % rhythm.length];
      if (k === "c" && i % 4 === 1 && i === n - 1) k = "b";   // jangan tinggalkan setengah baris kosong
      var b = el("button", "shot shot--" + k + " reveal");
      b.type = "button";
      b.setAttribute("aria-label", "Perbesar foto: " + (str(g.alt) || "foto " + (i + 1)));
      b.appendChild(image(g.src, g.alt));
      b.addEventListener("click", function () { openLightbox(b); });
      b.dataset.alt = str(g.alt);
      $("#mosaic").appendChild(b);
    });
  }

  /* ---------- Hadiah ---------- */
  var gift = D.gift || {}, ship = gift.shipping || {};
  var accounts = (gift.accounts || []).filter(function (a) { return a && str(a.number); });
  accounts.forEach(function (a) {
    var box = el("div", "account");
    add(box, "p", "account__bank", a.bank);
    add(box, "p", "account__no", a.number);
    add(box, "p", "account__holder", str(a.holder) ? "a.n. " + str(a.holder) : "");
    var b = box.appendChild(el("button", "btn btn--dark", "Salin nomor rekening"));
    b.type = "button";
    b.addEventListener("click", function () { copy(str(a.number).replace(/[\s-]/g, ""), "Nomor rekening tersalin"); });
    $("#accounts").appendChild(box);
  });
  if (str(ship.address)) {
    $(".ship__to").textContent = [str(ship.recipient), str(ship.phone)].filter(Boolean).join(", ");
    $(".ship__addr").textContent = str(ship.address);
    $("#copyShip").addEventListener("click", function () { copy(ship.address, "Alamat kirim tersalin"); });
  } else $("#ship").remove();
  if (!accounts.length && !str(ship.address)) $("#hadiah").remove();

  /* ---------- Label foto ---------- */
  $$(".frame img, .shot img").forEach(function (i) { tag(i.parentNode, i.getAttribute("src")); });
  if (str(cover.photo)) tag($("#cover"), cover.photo);

  /* ---------- Salin ke papan klip ---------- */
  var toastTimer;
  function toast(msg) {
    var t = $("#toast");
    t.textContent = msg; t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 2600);
  }
  function fallbackCopy(text) {
    var ta = el("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    ta.remove();
    return ok;
  }
  function copy(text, done) {
    text = str(text);
    var fail = function () {
      if (fallbackCopy(text)) toast(done);
      else toast("Belum tersalin. Tekan lama pada teksnya untuk menyalin.");
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast(done); }, fail);
    else fail();
  }

  /* ---------- Ucapan tamu ---------- */
  (function () {
    var cfg = D.wishes || {}, box = $("#ucapan");
    if (cfg.enabled === false) return box.remove();
    var url = safeUrl(cfg.endpoint), form = $("#wishForm"), list = $("#wishList");
    var more = $("#wMore"), note = $("#wNote"), send = $("#wSend");
    var KEY = "ucapan:" + pairTitle + ":" + str(D.weddingDate);
    var items = [], shown = 4;
    if (to) $("#wName").value = to.slice(0, 60);

    function render() {
      list.textContent = "";
      if (!items.length) list.appendChild(el("li", "wish wish--empty", "Belum ada ucapan. Jadilah yang pertama."));
      items.slice(0, shown).forEach(function (w) {
        var li = el("li", "wish");
        add(li, "p", "wish__name", w.name);
        add(li, "p", "wish__att", w.att);
        add(li, "p", "wish__msg", w.msg);
        list.appendChild(li);
      });
      more.hidden = items.length <= shown;
    }
    function local() {
      try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
    }
    function load() {
      if (!url) { items = local(); return render(); }
      fetch(url).then(function (r) { return r.json(); }).then(function (r) {
        items = Array.isArray(r) ? r : [];
        render();
      }).catch(function () {
        render();
        note.textContent = "Daftar ucapan belum bisa dimuat. Coba muat ulang halaman.";
      });
    }
    more.addEventListener("click", function () { shown += 6; render(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var w = {
        name: str($("#wName").value).slice(0, 60),
        att: str((form.querySelector('input[name="att"]:checked') || {}).value),
        msg: str($("#wMsg").value).slice(0, 300)
      };
      if (!w.name || !w.msg) { note.textContent = "Isi nama dan ucapan dulu, ya."; return; }
      function ok() {
        items.unshift(w); render();
        $("#wMsg").value = "";
        note.textContent = url ? "Ucapan terkirim. Terima kasih." : "Tersimpan di HP ini saja (mode contoh).";
        send.disabled = false;
      }
      send.disabled = true;
      if (!url) {
        try { localStorage.setItem(KEY, JSON.stringify([w].concat(local()).slice(0, 100))); } catch (err) {}
        return ok();
      }
      note.textContent = "Mengirim...";
      fetch(url, { method: "POST", body: JSON.stringify(w) })
        .then(function (r) { return r.json(); })
        .then(function (r) { if (!r.ok) throw new Error(); ok(); })
        .catch(function () {
          send.disabled = false;
          note.textContent = "Belum terkirim. Periksa internet lalu tekan Kirim lagi.";
        });
    });
    if (!url) note.textContent = "Mode contoh: ucapan hanya tersimpan di HP ini.";
    load();
  })();

  /* ---------- Pembuat undangan ---------- */
  (function () {
    var mk = D.maker || {}, tt = str(mk.tiktok).replace(/^@/, ""), wa = str(mk.whatsapp).replace(/\D/g, "").replace(/^620?/, "62").replace(/^0/, "62");
    var a = $("#mkTiktok"), b = $("#mkWa");
    if (tt) { a.href = "https://www.tiktok.com/@" + encodeURIComponent(tt); a.textContent = "TikTok @" + tt; } else a.remove();
    if (wa) {
      b.href = "https://wa.me/" + wa + (str(mk.whatsappMessage) ? "?text=" + encodeURIComponent(mk.whatsappMessage) : "");
      b.textContent = "WhatsApp " + wa.replace(/^62/, "0");
    } else b.remove();
    if (!tt && !wa && !str(mk.text)) $("#maker").remove();
  })();

  /* ---------- Hitung mundur ---------- */
  var target = moment(D.weddingDate, D.countdownTime), timer;
  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      clearInterval(timer);
      $("#clock").hidden = true;
      var done = $("#countDone");
      done.hidden = false;
      var sameDay = -diff < 86400e3;
      done.textContent = sameDay ? "Hari ini kami mengikat janji." : "Alhamdulillah, kami telah resmi menikah. Terima kasih atas doa restunya.";
      $("#countTitle").textContent = sameDay ? "Hari bahagia telah tiba" : "Hari bahagia telah berlalu";
      return;
    }
    var s = Math.floor(diff / 1000);
    $("#cdD").textContent = Math.floor(s / 86400);
    $("#cdH").textContent = pad(Math.floor(s / 3600) % 24);
    $("#cdM").textContent = pad(Math.floor(s / 60) % 60);
    $("#cdS").textContent = pad(s % 60);
  }
  if (target == null) $("#hitung").remove();
  else { timer = setInterval(tick, 1000); tick(); }

  /* ---------- Musik ---------- */
  var music = D.music || {}, audio = $("#audio"), mBtn = $("#musicBtn"), hasMusic = !!str(music.src);
  var resume = false;
  if (hasMusic) {
    audio.src = music.src;
    audio.volume = typeof music.volume === "number" ? Math.min(1, Math.max(0, music.volume)) : 0.6;
    var label = function () {
      var on = !audio.paused;
      mBtn.setAttribute("aria-pressed", String(on));
      mBtn.setAttribute("aria-label", (on ? "Jeda musik" : "Putar musik") + (str(music.title) ? ": " + music.title : ""));
    };
    audio.addEventListener("play", label);
    audio.addEventListener("pause", label);
    audio.addEventListener("error", function () { mBtn.hidden = true; });
    mBtn.addEventListener("click", function () { if (audio.paused) play(); else audio.pause(); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { resume = !audio.paused; audio.pause(); }
      else if (resume) play();
    });
    label();
  }
  function play() {
    var p = audio.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* ---------- Buka undangan ---------- */
  var opened = false;
  $("#openBtn").addEventListener("click", function () {
    if (opened) return;
    opened = true;
    window.scrollTo(0, 0);
    $("#cover").classList.add("is-open");
    document.body.classList.remove("is-locked");
    $("#page").inert = false;
    if (hasMusic) { mBtn.hidden = false; play(); }
    $("#dock").hidden = !$("#dock").children.length;
    setTimeout(function () {
      var h = $(".intro__headline") || $("#intro");
      h.focus({ preventScroll: true });
      onScroll();
    }, reduced ? 0 : 900);
  });

  /* ---------- Navigasi ---------- */
  var links = $$("#dock a").filter(function (a) {
    if ($(a.getAttribute("href"))) return true;
    a.remove(); return false;
  });
  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      $(a.getAttribute("href")).scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    });
  });
  var ticking = false;
  function onScroll() {
    var mid = window.innerHeight * 0.45, current = null;
    links.forEach(function (a) {
      if ($(a.getAttribute("href")).getBoundingClientRect().top < mid) current = a;
    });
    links.forEach(function (a) { a.setAttribute("aria-current", String(a === current)); });
    var end = $("#penutup").getBoundingClientRect().top < mid;
    $("#dock").style.visibility = end ? "hidden" : "";
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });

  /* ---------- Reveal foto ---------- */
  if ("IntersectionObserver" in window && !reduced) {
    document.documentElement.classList.add("js-anim");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach(function (n) { io.observe(n); });
  }

  /* ---------- Lightbox ---------- */
  var lb = $("#lightbox"), idx = 0, opener = null;
  function all() { return $$("#mosaic .shot"); }
  function show(i) {
    var list = all(); idx = (i + list.length) % list.length;
    var img = $("img", list[idx]);
    $("#lbImg").src = img.src; $("#lbImg").alt = img.alt;
    $("#lbCap").textContent = list[idx].dataset.alt;
    $("#lbPrev").hidden = $("#lbNext").hidden = list.length < 2;
  }
  function openLightbox(btn) {
    opener = btn; show(all().indexOf(btn));
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open", "");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    if (lb.close) lb.close(); else { lb.removeAttribute("open"); onClosed(); }
  }
  function onClosed() { document.body.style.overflow = ""; if (opener) opener.focus({ preventScroll: true }); }
  lb.addEventListener("close", onClosed);
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", function () { show(idx - 1); });
  $("#lbNext").addEventListener("click", function () { show(idx + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  lb.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  var x0 = null;
  lb.addEventListener("touchstart", function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (x0 == null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });

  /* ---------- Ronce melati ---------- */
  function svg(tag, attrs, parent) {
    var n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function strand(count) {
    var h = count * 11 + 46, s = svg("svg", { viewBox: "0 0 20 " + h, width: 20, height: h });
    svg("line", { x1: 10, y1: 0, x2: 10, y2: count * 11, stroke: "#c9d0c3", "stroke-width": ".8" }, s);
    for (var i = 0; i < count; i++) {
      [[6.4, i * 11 + 6, -28], [13.6, i * 11 + 11, 28]].forEach(function (b) {
        svg("ellipse", { cx: b[0], cy: b[1], rx: 3.6, ry: 6.6, fill: "#f4f3ea", transform: "rotate(" + b[2] + " " + b[0] + " " + b[1] + ")" }, s);
      });
    }
    var y = count * 11 + 12;
    svg("circle", { cx: 10, cy: y, r: 8.5, fill: "#7a2e36" }, s);
    svg("path", { d: "M6 " + y + "q4-7 8 0q-4 6-8 0", fill: "#9a424b" }, s);
    svg("path", { d: "M10 " + (y + 8) + "c7 8 5 22 0 24c-5-2-7-16 0-24", fill: "#d2b06a" }, s);
    return s;
  }
  $$("[data-ronce]").forEach(function (box) {
    var n = +box.getAttribute("data-ronce");
    (box.classList.contains("ronce--cover-l") ? [5, 9] : [9, 5]).slice(0, n).forEach(function (len) { box.appendChild(strand(len)); });
  });

  /* ---------- Peta ilustratif (bukan peta akurat) ---------- */
  function drawMap(box) {
    var s = svg("svg", { viewBox: "0 0 400 400", preserveAspectRatio: "xMidYMid slice", role: "img", "aria-label": "Ilustrasi lokasi acara" });
    function path(d, stroke, w, extra) {
      var a = { d: d, fill: "none", stroke: stroke, "stroke-width": w, "stroke-linecap": "round" };
      for (var k in extra) a[k] = extra[k];
      svg("path", a, s);
    }
    [["M-10 20h130l-20 90-110 20z"], ["M255 -10h160v120l-140 -10z"], ["M270 270l140-15v160h-170z"]].forEach(function (d) {
      svg("path", { d: d[0], fill: "#c6cdbc" }, s);
    });
    path("M-20 330C80 300 120 370 210 350S330 300 420 330", "#aebcb6", 18);
    path("M-10 150C90 140 150 205 210 200S330 150 410 160", "#f4f5ef", 16);
    path("M180 -10C170 70 225 130 210 200S170 320 190 420", "#f4f5ef", 16);
    path("M60 -10L90 146M300 -10L285 172M90 146L70 420M285 172L330 420M-10 250L188 262M213 235L410 250", "#f4f5ef", 6);
    path("M180 -10C170 70 225 130 210 200", "#6e252e", 2.5, { "stroke-dasharray": "2 9" });
    svg("circle", { cx: 210, cy: 200, r: 46, fill: "#6e252e", opacity: ".14" }, s);
    svg("path", { d: "M210 204C196 186 186 174 186 160a24 24 0 0 1 48 0c0 14-10 26-24 44z", fill: "#6e252e" }, s);
    svg("circle", { cx: 210, cy: 160, r: 8, fill: "#f4f5ef" }, s);
    var t = svg("text", { x: 210, y: 270, "text-anchor": "middle", fill: "#1c2a23", "font-size": 22, "font-family": "Italiana, Georgia, serif" }, s);
    t.textContent = str(loc.name);
    box.appendChild(s);
  }
})();
