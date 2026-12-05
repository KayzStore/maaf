// ==========================================================
// KONFIGURASI SURAT — Mudah diedit sesuai kebutuhan kamu
// ==========================================================
window.LETTER_CONFIG = {
  // Nama panggilan dia & nama kamu
  untuk: "Muti",
  dari: "Erlend",

  // Label kecil di pojok atas amplop & surat
  eyebrowCover: "CATATAN KECIL · UNTUK MUTI",
  letterDateLabel: "ditulis pelan-pelan, dari Erlend buat Muti",

  // Nomor WhatsApp kamu (format internasional tanpa +, contoh: "6281234567890")
  // Biarkan kosong "" kalau nggak mau pakai tombol balas WhatsApp
  whatsappNumber: "",
  whatsappMessage: "Erlend, aku udah baca semuanya... jangan diulangin lagi ya.",

  // File lagu latar (bawaan: felt piano & strings lembut buatan khusus)
  // Kamu juga bisa ganti dengan file .mp3 sendiri di folder assets/
  audioSrc: "assets/lagu.wav",
  audioLabel: "untuk Muti · felt piano",

  // --- SCENE 1: AMPLOP ---
  coverTitle: "Maaf ya, Muti, kalau aku udah bikin kamu capek.",
  coverSub: "Aku nulis ini pelan-pelan. Kalau lagi sempat, buka sebentar ya.",
  sealHint: "sentuh segel untuk membuka",
  soundHint: "nyalakan suara biar lebih kerasa",

  // --- SCENE 2: PENGAKUAN ---
  letterTitle: "Aku salah, Muti. Dan aku nggak mau nyari alasan.",
  letterParagraphs: [
    "Aku tau kata maaf aja nggak langsung bikin rasa kecewa kamu hilang. Aku juga sadar, sikapku kemarin egois dan kurang mikirin gimana rasanya jadi kamu.",
    "Kamu nggak pernah pantes diperlakuin setengah-setengah, apalagi sampai bikin hati kamu nggak tenang gara-gara hal yang seharusnya bisa aku jaga.",
    "Kalau aku masih nggak cukup dan belum jadi apa yang kamu mau, jadiin aku seperti yang kamu mau ya—tolong jangan ganti aku sama orang lain. Ajarin aku, arahin aku, aku mau terus belajar dan berubah biar pantas buat kamu.",
    "Karena kamu itu cinta terakhir buat aku, rumah paling nyaman buat aku pulang. Nggak ada tempat lain yang aku tuju selain kamu, dan aku sayang, sayang, sayanggg banget sama kamu, Muti."
  ],
  letterFootnote: "— sentuh paragraf mana aja kalau pengen berhenti sebentar",

  // --- SCENE 3: DUA POLAROID (FOTO MUTI) ---
  polaroidTitle: "Dua hal yang selalu bikin aku sadar.",
  polaroidSub: "Sentuh fotonya pelan-pelan ya, Muti — ada catatan kecil di baliknya.",
  polaroids: [
    {
      id: "p1",
      src: "assets/foto-1.jpg",
      stamp: "CATATAN 01",
      caption: "senyum yang paling nggak pengen aku bikin hilang.",
      backTitle: "Tentang senyum kamu, Muti",
      backText:
        "Tiap lihat foto ini, aku selalu ngerasa beruntung banget pernah ketemu kamu. Dan justru karena itu, aku paling kesel sama diriku sendiri tiap kali aku jadi alasan senyum ini berubah jadi sedih atau capek."
    },
    {
      id: "p2",
      src: "assets/foto-2.jpg",
      stamp: "CATATAN 02",
      caption: "rumah paling nyaman buat aku pulang.",
      backTitle: "Tentang kamu yang berharga",
      backText:
        "Aku tau aku masih jauh dari sempurna dan belum sepenuhnya jadi apa yang kamu mau. Tapi perasaanku ke kamu nggak pernah main-main, Muti. Kamu cinta terakhir buat aku, dan aku mau terus belajar biar selalu bisa jaga hati kamu."
    }
  ],

  // --- SCENE 4: JANJI NYATA ---
  promisesTitle: "Hal kecil yang mau aku benerin mulai hari ini.",
  promisesSub: "Sentuh satu-satu kalau kamu mau pegang janjiku ini, Muti.",
  promises: [
    {
      title: "Lebih dulu dengerin, bukan langsung ngeyel.",
      desc: "Menahan ego, dan beneran mahamin apa yang lagi kamu rasain."
    },
    {
      title: "Belajar jadi seperti yang kamu mau.",
      desc: "Kalau aku masih kurang, kasih tau aku—aku bakal benerin, bukan menghindar."
    },
    {
      title: "Nggak ngulangin kesalahan yang sama.",
      desc: "Maaf yang tulus itu kelihatan dari perubahan, bukan cuma janji manis."
    },
    {
      title: "Selalu pulang ke kamu dan jaga hati kamu.",
      desc: "Nggak bikin kamu nebak-nebak, ragu, atau ngerasa sendirian lagi."
    }
  ],
  promisesCompleteNote: "terima kasih ya Muti, udah mau baca sejauh ini.",

  // --- SCENE 5: PENUTUP & PILIHAN ---
  forgiveTitle: "Muti, boleh aku minta satu kesempatan lagi?",
  forgiveBody:
    "Aku nggak maksa kamu harus langsung lupa semuanya detik ini juga. Kalau aku masih belum cukup, bentuk aku jadi seperti yang kamu mau ya—asal jangan ganti aku sama orang lain. Kamu rumah paling nyaman buat aku pulang, dan aku sayang sayang sayanggg banget sama kamu.",
  btnForgiveText: "Aku maafin, jangan diulang ya",

  // Respons lembut & tulus kalau dia klik "Masih kesel dikit..."
  stillMadStages: [
    {
      btnLabel: "Masih kesel dikit...",
      reply:
        "Wajar banget kok kalau masih kesel, Muti. Aku yang salah, jadi kamu berhak marah. Mau aku dengerin semua unek-unek kamu dulu?"
    },
    {
      btnLabel: "Beneran mau dengerin?",
      reply:
        "Beneran. Tanpa motong, tanpa nyalahin balik. Aku siap dengerin semuanya—plus nanti aku beliin makanan atau jajan favorit kamu deh."
    },
    {
      btnLabel: "Hmm... oke, tapi traktir ya",
      reply: "Deal! Apapun buat Muti asal senyum lagi."
    }
  ],

  // --- HALAMAN AKHIR SETELAH DIMAAFIN ---
  finaleEyebrow: "TERIMA KASIH BANYAK, MUTI",
  finaleTitle: "Makasih udah mau maafin aku, Muti.",
  finaleBody:
    "Aku nggak bakal nganggep enteng kesempatan ini. Makasih udah nggak ganti aku sama orang lain, udah sabar sama kurangnya aku, dan tetap jadi rumah paling nyaman buat aku pulang. Aku sayang sayang sayanggg banget sama kamu, Muti.",
  finaleBodyTraktir:
    "Siap laksanakan, nanti aku traktir apapun yang Muti mau! Makasih banyak udah mau kasih aku kesempatan buat nebus salahku, jadi seperti yang kamu mau, dan tetap jadi rumah paling nyaman buat aku pulang. Aku sayang sayang sayanggg banget sama kamu, Muti.",
  finaleSignPrefix: "Dengan sepenuh hati,"
};
