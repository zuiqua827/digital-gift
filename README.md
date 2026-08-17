# A Little Digital Gift 🎁

A premium, interactive digital gift website for Birthday, Anniversary, or any special occasion.

## 🚀 Getting Started

### 1. Installation

First, make sure you have Node.js installed. Then, run the following command to install the necessary dependencies:

```bash
npm install
```

### 2. Development

To start the development server and view the project locally:

```bash
npm run dev
```

Open `http://localhost:5173` (or the provided URL) in your browser.

### 3. Production Build

To create a production-ready build:

```bash
npm run build
```

This will generate a `dist` folder that you can deploy to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

---

## 🎨 Customization

All the content of the website is configurable via a single file: `src/data/giftData.ts`.

### Changing Occasion (Birthday / Anniversary)
Open `src/data/giftData.ts` and change the `occasion` property.

```ts
export const giftData: GiftData = {
  occasion: "Anniversary", // Change here
  // ...
};
```

### Changing Names & Messages
Modify properties like `receiverName`, `senderName`, `openingHeading`, and the messages array:

```ts
export const giftData: GiftData = {
  // ...
  receiverName: "Kimmy",
  senderName: "Hari Pa",
  openingHeading: "HAPPY BIRTHDAY",
  messages: [
    "Di hari spesial ini...",
    "aku cuma ingin kamu tahu..."
  ],
  // ...
};
```

### Changing Photos
Place your photos inside the `public/images/` directory. Then, update the `memories` array in `giftData.ts` with the correct paths:

```ts
  memories: [
    {
      image: "/images/your-photo.jpg",
      title: "Our Memory",
      caption: "Caption goes here",
      date: "Date here"
    }
  ]
```

### Changing Background Music
Place your MP3 file inside the `public/music/` directory. Update the `musicUrl` in `giftData.ts` (e.g., `"/music/your-song.mp3"`). If no music is provided or if the browser blocks autoplay, the user can manually play it using the floating music button.

---

## 🛠️ Technology Stack
- React + Vite
- TypeScript
- Tailwind CSS v4
- Framer Motion (Animations)
- Lucide React (Icons)
