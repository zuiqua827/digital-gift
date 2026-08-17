export interface Memory {
  image: string;
  title: string;
  caption: string;
  date?: string;
}

export interface Lyric {
  start: number;
  end: number;
  text: string;
}

export interface GiftData {
  occasion: "Birthday" | "Anniversary";
  receiverName: string;
  senderName: string;
  date: string;
  musicUrl: string;
  openingTitle: string;
  openingHeading: string;
  openingQuote: string;
  messages: string[];
  memories: Memory[];
  flowerMessage: string;
  heartMessage: string;
  finalHeading: string;
  finalName: string;
  finalMessage: string;
  lyrics: Lyric[];
}

export const giftData: GiftData = {
  // ==========================================
  // IDENTITAS
  // ==========================================

  occasion: "Birthday",

  receiverName: "Syahrul Fauzi",

  senderName: "Adikmu",

  date: "A special day, just for you",

  musicUrl: "/music/backsound.mp3",


  // ==========================================
  // OPENING
  // ==========================================

  openingTitle: "For My Amazing Brother",

  openingHeading: "HAPPY BIRTHDAY",

  openingQuote:
    "Hari ini adalah hari spesial untuk seseorang yang mungkin tidak selalu aku bilang, tapi keberadaannya sangat berarti dalam hidupku.",


  // ==========================================
  // MESSAGE / STORY
  // ==========================================

  messages: [
    "Hari ini bukan hanya tentang bertambahnya usia, Kak...",

    "Hari ini adalah tentang perjalanan panjang yang sudah Kakak lewati sampai sejauh ini.",

    "Ada banyak hal yang mungkin tidak pernah aku ucapkan secara langsung...",

    "Terima kasih sudah menjadi kakak yang selalu ada, baik dalam hal-hal besar maupun dalam hal-hal kecil.",

    "Terima kasih untuk setiap nasihat, bantuan, candaan, dan semua momen yang pernah kita lewati bersama.",

    "Mungkin aku tidak selalu menjadi adik yang pandai menunjukkan rasa sayang...",

    "Tapi percayalah, aku sangat bersyukur memiliki kakak seperti Kakak.",

    "Semoga di usia yang baru ini, semua perjuangan Kakak perlahan menemukan hasil yang indah.",

    "Semoga langkah Kakak selalu dimudahkan, rezeki dilancarkan, kesehatan dijaga, dan semua impian yang sedang diperjuangkan bisa menjadi kenyataan.",

    "Dan kalau suatu hari nanti hidup terasa berat, semoga Kakak selalu ingat bahwa ada keluarga yang selalu mendoakan dan mendukung Kakak."
  ],


  // ==========================================
  // MEMORY GALLERY
  // ==========================================

  memories: [
    {
      image: "/images/kenangan1.jpeg",
      title: "A Little Memory",
      caption:
        "Mungkin terlihat seperti momen sederhana, tapi justru hal-hal sederhana seperti ini yang suatu hari akan menjadi kenangan paling berharga.",
      date: "One beautiful moment"
    },

    {
      image: "/images/kenangan2.jpeg",
      title: "Growing Together",
      caption:
        "Waktu terus berjalan dan banyak hal berubah, tapi kenangan yang kita punya akan selalu menjadi bagian dari perjalanan kita.",
      date: "A memory to remember"
    },

    {
      image: "/images/kenangan3.jpeg",
      title: "One Of Many Stories",
      caption:
        "Terima kasih sudah menjadi bagian dari begitu banyak cerita dalam hidupku. Semoga cerita baik kita tidak berhenti sampai di sini.",
      date: "A moment worth keeping"
    },

    {
      image: "/images/kenangan4.jpeg",
      title: "More Memories To Come",
      caption:
        "Ini mungkin hanya beberapa foto dari sekian banyak kenangan. Semoga ke depannya masih ada banyak cerita indah yang bisa kita buat bersama.",
      date: "And the story continues..."
    }
  ],


  // ==========================================
  // FLOWER INTERACTION
  // ==========================================

  flowerMessage:
    "Seperti bunga yang perlahan mekar, semoga kehidupan Kakak juga selalu dipenuhi hal-hal baik, kebahagiaan, dan kesempatan baru. 🌸",


  // ==========================================
  // HEART INTERACTION
  // ==========================================

  heartMessage:
    "Mungkin aku jarang mengatakannya, tapi aku benar-benar sayang dan bersyukur punya Kakak seperti kamu. Terima kasih sudah menjadi bagian penting dalam hidupku. ❤️",


  // ==========================================
  // FINAL SURPRISE
  // ==========================================

  finalHeading: "HAPPY BIRTHDAY",

  finalName: "SYAHRUL FAUZI",

  finalMessage:
    "Selamat ulang tahun, Kak. Terima kasih untuk semua hal yang mungkin selama ini terlihat sederhana, tetapi sebenarnya sangat berarti. Terima kasih untuk setiap nasihat, bantuan, tawa, dan semua momen yang sudah kita lewati bersama. Aku mungkin bukan adik yang selalu pandai menunjukkan rasa sayang, tetapi aku benar-benar bersyukur memiliki Kakak seperti kamu. Semoga di usia yang baru ini Kakak semakin bahagia, semakin kuat, semakin dekat dengan semua impian, dan selalu diberikan kesehatan serta kemudahan dalam setiap langkah. Semoga semua hal baik yang Kakak doakan perlahan datang satu per satu. Dan apa pun yang terjadi nanti, jangan pernah lupa bahwa keluarga akan selalu mendoakan yang terbaik untuk Kakak. Selamat ulang tahun, Kak. Semoga hari ini menjadi awal dari banyak kebahagiaan yang lebih besar. ❤️",


  // ==========================================
  // LYRIC / CINEMATIC TEXT
  // ==========================================

  lyrics: [
    {
      start: 0.5,
      end: 4.5,
      text: "A little surprise, just for you..."
    },

    {
      start: 4.5,
      end: 9.0,
      text: "For someone who means so much to our family."
    },

    {
      start: 9.0,
      end: 14.0,
      text: "Thank you for being an amazing brother."
    },

    {
      start: 14.0,
      end: 19.0,
      text: "For every laugh, every lesson, and every memory."
    },

    {
      start: 19.0,
      end: 24.0,
      text: "May your new journey be filled with beautiful things."
    },

    {
      start: 24.0,
      end: 29.0,
      text: "May every dream you're chasing find its way to you."
    },

    {
      start: 29.0,
      end: 34.0,
      text: "And wherever life takes you..."
    },

    {
      start: 34.0,
      end: 39.0,
      text: "Always remember that you are loved."
    },

    {
      start: 39.0,
      end: 44.0,
      text: "Happy Birthday, Kak. ❤️"
    }
  ]
};