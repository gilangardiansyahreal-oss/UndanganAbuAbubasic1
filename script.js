// DATA UNDANGAN: cukup ubah isi di dalam tanda kutip. \n = baris baru.
// waktuAcara: tahun-bulan-tanggal T jam (WIB), dipakai hitung mundur.
const DATA = {
  "pria": {
    "nama": "Gilang Ardiansyah",
    "panggilan": "Rizky",
    "orangTua": "Putra dari\nBapak Ahmad & Ibu Siti",
    "foto": "mpllakilaki.jpg"
  },
  "wanita": {
    "nama": "Fitria Anggraini",
    "panggilan": "Fitria",
    "orangTua": "Putri dari\nBapak Budi & Ibu Rini",
    "foto": "mplperempuan.jpg"
  },
  "tanggal": "14 Desember 2025",
  "waktuAcara": "2025-12-14T00:00:00+07:00",
  "lokasi": {
    "nama": "Masjid Al-Ikhlas",
    "alamat": "Jl. Melati No. 12, Jakarta"
  },
  "teks": {
    "tombolBuka": "Buka Undangan",
    "salam": "Assalamu’alaikum\nWarahmatullahi Wabarakatuh",
    "pembuka": "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami.",
    "ayat": "Di antara tanda kebesaran Allah, Dia menciptakan pasangan untukmu dari jenismu sendiri agar kamu merasa tenteram, dan Dia menumbuhkan di antara kalian rasa cinta dan kasih sayang.",
    "sumberAyat": "Makna QS. Ar-Rum: 21",
    "harapan": "Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
    "subMempelai": "Dua hati, satu tujuan",
    "janji": "Bersama, kami melangkah\nmenuju kehidupan baru.",
    "hadiah": "Doa restu Anda adalah hadiah terindah. Bila ingin memberi tanda kasih, bisa melalui:",
    "penutup": "Kami dengan tulus mengucapkan terima kasih atas doa, restu dan kehadiran Anda dalam hari bahagia kami."
  },
  "hadiah": [
    {
      "nama": "kostool",
      "nomor": "1234 5678 90",
      "pemilik": "a.n. Rizky Pratama",
      "gambar": "bab1.jpg"
    },
    {
      "nama": "BRI",
      "nomor": "9876 5432 10",
      "pemilik": "a.n. Fitria Anggraini",
      "gambar": "bab8.jpg"
    },
    {
      "nama": "Kirim Kado",
      "nomor": "Alamat penerima",
      "pemilik": "Nama penerima dan nomor HP",
      "gambar": ""
    }
  ],
  "foto": {
    "sampul": "sampul.jpg",
    "galeri": [
      "bab1.jpg",
      "bab2.jpg",
      "bab3.jpg",
      "bab4.jpg",
      "bab5.jpg",
      "bab6.jpg"
    ],
    "banner": "gilangard.jpg"
  },
  "musik": "cintaku.mp3",
  "nomorWA": "",
  "urlKomentar": "",
  "cerita": [
    {
      "tahun": "2022",
      "judul": "Pertemuan",
      "isi": "Awalnya aku tidak pernah menyangka akan bertemu dengannya. Semua bermula dari sebuah perkenalan yang sederhana. Tanpa kusadari, seseorang yang awalnya asing perlahan mulai mendapatkan tempat tersendiri di hidupku.",
      "foto": "bab1.jpg"
    },
    {
      "tahun": "2022",
      "judul": "Mulai Dekat",
      "isi": "Setelah mulai saling mengenal, aku jadi semakin sering mencari alasan untuk bisa berbicara dengannya. Bahkan, hal-hal kecil seperti bercanda di sela-sela kesibukan sekolah pun terasa menyenangkan. Perlahan, kami bukan lagi dua orang asing.",
      "foto": "bab2.jpg"
    },
    {
      "tahun": "2022",
      "judul": "Semakin Nyaman",
      "isi": "Setelah semakin dekat di sekolah, kami mulai sesekali menghabiskan waktu bersama di luar jam pelajaran. Suatu malam, kami pergi ke sebuah kafe sederhana untuk menikmati minuman sambil bercerita tentang banyak hal. Dari pertemuan-pertemuan kecil itu, aku semakin merasa nyaman berada di dekatnya.",
      "foto": "bab3.jpg"
    },
    {
      "tahun": "2022",
      "judul": "Perjalanan Pertama",
      "isi": "Beberapa minggu kemudian, kami memutuskan menghabiskan waktu bersama dengan berjalan-jalan ke pusat kota. Kami mencoba beberapa tempat makan, mengambil foto, dan sesekali tertawa karena hal-hal kecil yang terjadi sepanjang perjalanan. Hari itu menjadi salah satu kenangan yang membuatku semakin yakin bahwa aku ingin terus mengenalnya.",
      "foto": "bab4.jpg"
    },
    {
      "tahun": "2023",
      "judul": "Kenangan yang Tersimpan",
      "isi": "Memasuki tahun berikutnya, semakin banyak hal yang kami lalui bersama. Dari merayakan ulang tahun sederhana, mengabadikan momen lewat foto, hingga saling menemani di hari-hari yang melelahkan. Aku mulai menyadari bahwa kenangan terbaik ternyata sering datang dari hal-hal sederhana bersamanya.",
      "foto": "bab5.jpg"
    },
    {
      "tahun": "2023",
      "judul": "Mulai Mengerti",
      "isi": "Tidak semua hari berjalan menyenangkan, terkadang kesibukan membuat kami sulit meluangkan waktu bersama. Ada kalanya kami berbeda pendapat dan saling diam karena hal-hal kecil. Namun, dari situ aku mulai belajar memahami dirinya dan bagaimana menjaga hubungan ini agar tetap baik.",
      "foto": "bab6.jpg"
    },
    {
      "tahun": "2024",
      "judul": "Tetap Bersama",
      "isi": "Memasuki tahun 2024, kehidupan mulai membawa kami pada kesibukan masing-masing. Waktu bersama tidak lagi sebanyak dulu, tetapi kami berusaha tetap saling memberi kabar dan meluangkan waktu di tengah aktivitas. Aku mulai memahami bahwa hubungan bukan hanya tentang kebersamaan, tetapi juga tentang saling mengerti.",
      "foto": "bab7.jpg"
    },
    {
      "tahun": "2024",
      "judul": "Langkah Baru",
      "isi": "Tahun itu menjadi awal dari banyak perubahan dalam hidup kami. Setelah melewati masa-masa sekolah, kami mulai sibuk mengejar tujuan masing-masing dan mencoba mengenal dunia yang lebih luas. Meski keadaan tidak lagi sama seperti dulu, aku tetap ingin dia menjadi bagian dari setiap langkah yang kujalani.",
      "foto": "bab8.jpg"
    },
    {
      "tahun": "2025",
      "judul": "Saat Kami Mulai Menjauh",
      "isi": "Tahun itu menjadi salah satu masa tersulit bagi kami. Kesalahpahaman kecil perlahan berubah menjadi pertengkaran, pesan-pesan yang dulu selalu dibalas kini sering dibiarkan begitu saja. Malam itu kami duduk bersebelahan, tetapi rasanya ada jarak yang belum pernah sejauh itu di antara kami.",
      "foto": "bab9.jpg"
    },
    {
      "tahun": "2025",
      "judul": "Hampir Kehilangan",
      "isi": "Ada masa ketika kami sama-sama lelah mempertahankan hubungan ini. Aku sempat berpikir mungkin semuanya memang harus berakhir, sementara dia mulai terbiasa menjalani hari tanpa kehadiranku. Namun, di tengah keheningan itu, kami sebenarnya masih menyimpan banyak hal yang belum sempat diselesaikan.",
      "foto": "bab10.jpg"
    },
    {
      "tahun": "2025",
      "judul": "Kami Memilih Bertahan",
      "isi": "Setelah beberapa hari saling diam, akhirnya dia menghubungiku lebih dulu dan mengajakku bertemu. Malam itu kami duduk berdua, membicarakan semua hal yang selama ini hanya dipendam masing-masing; ada air mata, permintaan maaf, dan ketakutan kehilangan yang akhirnya kami akui. Untuk pertama kalinya, kami sadar bahwa saling mencintai saja tidak cukup jika tidak mau saling memahami.",
      "foto": "bab11.jpg"
    },
    {
      "tahun": "2026",
      "judul": "Mulai Serius",
      "isi": "Setelah melewati banyak pertengkaran dan hampir kehilangan satu sama lain, hubungan kami perlahan berubah menjadi lebih dewasa. Kali ini, kami tidak lagi hanya membicarakan kapan bisa bertemu, tetapi juga tentang cita-cita, pekerjaan, keluarga, dan kehidupan yang ingin kami bangun bersama. Aku mulai yakin bahwa dia bukan hanya seseorang yang ingin kutemani hari ini, tetapi juga seseorang yang ingin kuperjuangkan untuk masa depan.",
      "foto": "bab12.jpg"
    },
    {
      "tahun": "2026",
      "judul": "Sebuah Janji",
      "isi": "Suatu sore, kami duduk bersama membicarakan sesuatu yang dulu hanya menjadi angan-angan. Kami mulai menghitung langkah, memikirkan kesiapan, dan menyisihkan sedikit demi sedikit untuk mewujudkan kehidupan bersama. Aku tahu perjalanan kami belum selesai, tetapi kali ini kami tidak lagi sekadar berharap, kami mulai benar-benar mempersiapkannya.",
      "foto": "bab13.jpg"
    },
    {
      "tahun": "2026",
      "judul": "Restu Dua Keluarga",
      "isi": "Hari yang selama ini kami bicarakan akhirnya tiba. Aku datang bersama keluargaku untuk bertemu keluarganya, membawa niat baik yang sudah lama kami persiapkan; ada rasa gugup ketika kedua keluarga mulai duduk bersama dan membicarakan masa depan kami.",
      "foto": "bab14.jpg"
    }
  ]
};
