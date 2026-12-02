export type Book = {
  title: string;
  image: string;
  href: string;
};

export const books: Book[] = [
  {
    title: "Bhagavad Gita: Yesterday, Today & Tomorrow",
    image: "/images/bhagavad-gita.jpg",
    href: "https://www.en.booksindonesia.com/shop/bhagavad-gita-yesterday-today-tomorrow/",
  },
  {
    title: "The Mystery of Creator and Creation",
    image: "/images/creator-and-creation.jpg",
    href: "https://www.en.booksindonesia.com/shop/mystery-creator-creation-2/",
  },
  {
    title: "The Wisdom of Bali",
    image: "/images/wisdom-of-bali.jpg",
    href: "https://www.en.booksindonesia.com/shop/the-wisdom-of-bali/",
  },
  {
    title: "Live Yoga: The Yoga Sutras for Modern Times",
    image: "/images/live-yoga.jpg",
    href: "https://www.en.booksindonesia.com/shop/live-yoga-yoga-sutras-patanjali-modern-times/",
  },
  {
    title: "Soul Quest: Journey from Death to Immortality",
    image: "/images/soul-quest.jpg",
    href: "https://www.en.booksindonesia.com/shop/soul-quest-journey-death-immortality/",
  },
  {
    title: "Romancing Sindh",
    image: "/images/romancing-sindh.jpg",
    href: "https://www.en.booksindonesia.com/shop/romancing-sindh-treading-unchartered-territory-love-songs/",
  },
];

export const schedule = [
  { time: "06:00–06:35", activity: "Morning chant & fire purification" },
  { time: "06:45–07:45", activity: "Yoga asana" },
  { time: "12:00–12:30", activity: "Afternoon chant" },
  { time: "15:00–16:00", activity: "Ananda’s Neo Self-Empowerment Meditation" },
  { time: "17:30–18:15", activity: "Evening chant & fire purification" },
];

export const articles = [
  {
    title: "Mindfulness, no-mind, meditation, and yoga",
    excerpt: "A closer look at what meditation means beyond the language of mindfulness.",
    href: "https://ubudashram.org/mindfulness-mind-meditation-yoga/",
    image: "/images/meditation.jpg",
  },
  {
    title: "Dynamism vs aggressiveness",
    excerpt: "Why dynamic living calls for empathy, not aggression.",
    href: "https://ubudashram.org/dynamism-vs-agressiveness/",
    image: "/images/kirtan.jpg",
  },
  {
    title: "The “Focus” mantra",
    excerpt: "An inquiry into focus, intention and the promises of modern motivation.",
    href: "https://ubudashram.org/focus-mantra/",
    image: "/images/garden.jpg",
  },
  {
    title: "The “Here and Now” myth",
    excerpt: "Reflecting on the present moment and how the mind constructs time.",
    href: "https://ubudashram.org/now-myth/",
    image: "/images/monument.jpg",
  },
];
