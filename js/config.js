// ==========================================================
// KONFIGURASI SURAT — Mudah diedit sesuai kebutuhan kamu
// ==========================================================
window.LETTER_CONFIG = {
  // Nama panggilan dia & nama kamu
  untuk: "Kamu",
  dari: "Aku",

  // Label kecil di pojok atas amplop & surat
  eyebrowCover: "CATATAN KECIL · UNTUK KAMU",
  letterDateLabel: "ditulis pelan-pelan, buat kamu",

  // Nomor WhatsApp kamu (format internasional tanpa +, contoh: "6281234567890")
  // Biarkan kosong "" kalau nggak mau pakai tombol balas WhatsApp
  whatsappNumber: "",
  whatsappMessage: "Aku udah baca semuanya... jangan diulangin lagi ya.",

  // File lagu latar (bawaan: felt piano & strings lembut buatan khusus)
  // Kamu juga bisa ganti dengan file .mp3 sendiri di folder assets/
  audioSrc: "assets/lagu.wav",
  audioLabel: "untuk kamu · felt piano",

  // --- SCENE 1: AMPLOP ---
  coverTitle: "Maaf ya, kalau aku udah bikin kamu capek.",
  coverSub: "Aku nulis ini pelan-pelan. Kalau lagi sempat, buka sebentar ya.",
  sealHint: "sentuh segel untuk membuka",
  soundHint: "nyalakan suara biar lebih kerasa",

  // --- SCENE 2: PENGAKUAN ---
  letterTitle: "Aku salah. Dan aku nggak mau nyari alasan.",
  letterParagraphs: [
    "Aku tau kata maaf aja nggak langsung bikin rasa kecewa kamu hilang. Aku juga sadar, sikapku kemarin egois dan kurang mikirin gimana rasanya jadi kamu.",
    "Kamu nggak pernah pantes diperlakuin setengah-setengah, apalagi sampai bikin hati kamu nggak tenang gara-gara hal yang seharusnya bisa aku jaga.",
    "Kalau kemarin aku terlalu keras kepala atau kurang peka, aku beneran minta maaf. Bukan cuma biar suasana cepat balik normal—tapi karena aku nggak mau kehilangan kamu cuma gara-gara egoku sendiri."
  ],
  letterFootnote: "— sentuh paragraf mana aja kalau pengen berhenti sebentar",

  // --- SCENE 3: DUA POLAROID (FOTO KAMU) ---
  polaroidTitle: "Dua hal yang selalu bikin aku sadar.",
  polaroidSub: "Sentuh fotonya pelan-pelan ya — ada catatan kecil di baliknya.",
  polaroids: [
    {
      id: "p1",
      src: "assets/foto-1.jpg",
      stamp: "CATATAN 01",
      caption: "senyum yang paling nggak pengen aku bikin hilang.",
      backTitle: "Tentang senyum kamu",
      backText:
        "Tiap lihat foto ini, aku selalu ngerasa beruntung banget pernah ketemu kamu. Dan justru karena itu, aku paling kesel sama diriku sendiri tiap kali aku jadi alasan senyum ini berubah jadi sedih atau capek."
    },
    {
      id: "p2",
      src: "assets/foto-2.jpg",
      stamp: "CATATAN 02",
      caption: "bahkan pas lagi diem aja, kamu tetep duniaku.",
      backTitle: "Tentang kamu yang berharga",
      backText:
        "Aku tau aku masih jauh dari sempurna dan masih sering bikin salah. Tapi perasaanku ke kamu nggak pernah main-main. Aku mau terus belajar jadi tempat pulang yang bikin kamu tenang, bukan yang bikin kamu ragu."
    }
  ],

  // --- SCENE 4: JANJI NYATA ---
  promisesTitle: "Hal kecil yang mau aku benerin mulai hari ini.",
  promisesSub: "Sentuh satu-satu kalau kamu mau pegang janjiku ini.",
  promises: [
    {
      title: "Lebih dulu dengerin, bukan langsung ngeyel.",
      desc: "Menahan ego, dan beneran mahamin apa yang lagi kamu rasain."
    },
    {
      title: "Lebih jaga ucapan dan sikap.",
      desc: "Nggak lagi ngomong atau bertindak sembarangan pas lagi emosi."
    },
    {
      title: "Nggak ngulangin kesalahan yang sama.",
      desc: "Maaf yang tulus itu kelihatan dari perubahan, bukan cuma janji manis."
    },
    {
      title: "Selalu jujur dan ada buat kamu.",
      desc: "Nggak bikin kamu nebak-nebak atau ngerasa sendirian lagi."
    }
  ],
  promisesCompleteNote: "terima kasih ya, udah mau baca sejauh ini.",

  // --- SCENE 5: PENUTUP & PILIHAN ---
  forgiveTitle: "Boleh aku minta satu kesempatan lagi?",
  forgiveBody:
    "Aku nggak maksa kamu harus langsung lupa semuanya detik ini juga. Kalau masih butuh waktu buat tenang, aku bakal tunggu—sambil terus benerin diri. Tapi kalau hati kamu udah mulai agak lega...",
  btnForgiveText: "Aku maafin, jangan diulang ya",

  // Respons lembut & tulus kalau dia klik "Masih kesel dikit..."
  stillMadStages: [
    {
      btnLabel: "Masih kesel dikit...",
      reply:
        "Wajar banget kok kalau masih kesel. Aku yang salah, jadi kamu berhak marah. Mau aku dengerin semua unek-unek kamu dulu?"
    },
    {
      btnLabel: "Beneran mau dengerin?",
      reply:
        "Beneran. Tanpa motong, tanpa nyalahin balik. Aku siap dengerin semuanya—plus nanti aku beliin makanan atau jajan favorit kamu deh."
    },
    {
      btnLabel: "Hmm... oke, tapi traktir ya",
      reply: "Deal! Apapun buat kamu asal senyum lagi."
    }
  ],

  // --- HALAMAN AKHIR SETELAH DIMAAFIN ---
  finaleEyebrow: "TERIMA KASIH BANYAK",
  finaleTitle: "Makasih udah mau maafin aku.",
  finaleBody:
    "Aku nggak bakal nganggep enteng kesempatan ini. Makasih udah sabar, udah mau baca sampai akhir, dan masih mau ngasih ruang buat aku belajar jadi lebih baik buat kamu.",
  finaleBodyTraktir:
    "Siap laksanakan, nanti aku traktir apapun yang kamu mau! Makasih banyak udah mau kasih aku kesempatan buat nebus salahku dan belajar jadi lebih baik buat kamu.",
  finaleSignPrefix: "Dengan sepenuh hati,"
};
