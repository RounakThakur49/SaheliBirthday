export interface SaheliChapter {
  id: string;
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  accentHex: string;
  secondaryHex: string;
  stickerText: string;
  moodEmoji: string;
}

export const SAHELI_PROFILE = {
  fullName: "Saheli Paul",
  firstName: "Saheli",
  birthDateISO: "2003-11-29T00:00:00",
  birthDateDisplay: "29 · 11 · 2003",
  milestoneAge: 23,
  nextBirthdayISO: "2026-11-29T00:00:00",
  relationshipStartISO: "2022-08-20T00:00:00",
  relationshipDateDisplay: "20 · 08 · 2022",
  signOff: "Forever yours, always & beyond",
};

export const SAHELI_CHAPTERS: SaheliChapter[] = [
  {
    id: "queen",
    index: "01",
    tag: "Chapter XXIII · The Crown",
    title: "The Birthday Queen",
    subtitle: "29 November 2003 → 29 November 2026",
    caption:
      "Twenty-three candles could never outshine the warmth you bring into every single room you walk into.",
    image: "/photos/cake.png",
    accentHex: "#f4a8b8",
    secondaryHex: "#f7dfb9",
    stickerText: "Chapter 23 ✨",
    moodEmoji: "🎂",
  },
  {
    id: "heart-shirt",
    index: "02",
    tag: "My Favorite View",
    title: "Hearts Everywhere",
    subtitle: "That over-the-shoulder smile",
    caption:
      "Even surrounded by a hundred tiny red hearts, there is only one heart I ever look for — yours.",
    image: "/photos/heart-shirt.png",
    accentHex: "#fb7185",
    secondaryHex: "#fda4af",
    stickerText: "Pure Sunshine ♥",
    moodEmoji: "💖",
  },
  {
    id: "pout",
    index: "03",
    tag: "Unfiltered Joy",
    title: "The Cutest Drama",
    subtitle: "Zero filter, 100% adorable",
    caption:
      "Even your dramatic pout makes me fall harder. Every little expression of yours is my favorite masterpiece.",
    image: "/photos/pout.png",
    accentHex: "#fbbf24",
    secondaryHex: "#fb923c",
    stickerText: "10/10 Cute Pout",
    moodEmoji: "🥺",
  },
  {
    id: "saree-chin",
    index: "04",
    tag: "Emerald & Crimson",
    title: "Timeless Grace",
    subtitle: "Draped in magic",
    caption:
      "When you wear that emerald and crimson saree, time genuinely forgets how to move forward.",
    image: "/photos/saree-chin.png",
    accentHex: "#10b981",
    secondaryHex: "#e11d48",
    stickerText: "Showstopper ✦",
    moodEmoji: "✨",
  },
  {
    id: "saree-hair",
    index: "05",
    tag: "Softest Moment",
    title: "One Tuck of Hair",
    subtitle: "Effortlessly mesmerizing",
    caption:
      "One gentle smile, one strand tucked behind your ear — and suddenly every poem ever written makes sense.",
    image: "/photos/saree-hair.png",
    accentHex: "#34d399",
    secondaryHex: "#f472b6",
    stickerText: "Breathtaking 🌙",
    moodEmoji: "🌸",
  },
  {
    id: "flower",
    index: "06",
    tag: "In Full Bloom",
    title: "Soft as a Petal",
    subtitle: "Always glowing, always growing",
    caption:
      "At twenty-three, you bloom brighter than ever — kind, radiant, fierce, and endlessly lovable.",
    image: "/photos/flower-closeup.png",
    accentHex: "#e879f9",
    secondaryHex: "#34d399",
    stickerText: "Forever Glowing 🌺",
    moodEmoji: "🌺",
  },
  {
    id: "red-saree",
    index: "07",
    tag: "Crimson & Silver",
    title: "Poetry in Red",
    subtitle: "Silver jhumkas & that radiant smile",
    caption:
      "Draped in crimson red with silver jhumkas catching the light — you look like an entire festival wrapped in one smile.",
    image: "/photos/red-saree.jpg",
    accentHex: "#ff4d6d",
    secondaryHex: "#ffd166",
    stickerText: "Crimson Muse ♥",
    moodEmoji: "🌹",
  },
  {
    id: "us",
    index: "08",
    tag: "Since 20 · 08 · 2022",
    title: "Always Us",
    subtitle: "Over 4 years & counting",
    caption:
      "From August 20, 2022 to every tomorrow ahead — my favorite place in the entire universe is right beside you.",
    image: "/photos/couple.png",
    accentHex: "#c084fc",
    secondaryHex: "#fb7185",
    stickerText: "20.08.2022 → ∞",
    moodEmoji: "🫶",
  },
];

export interface BirthdayVoucher {
  id: string;
  code: string;
  emoji: string;
  title: string;
  description: string;
  accent: string;
}

export const BIRTHDAY_VOUCHERS: BirthdayVoucher[] = [
  {
    id: "rehans-date",
    code: "SAHELI-01",
    emoji: "🍽️",
    title: "Date at Rehan's Restaurant",
    description:
      "A special birthday dinner at your favorite spot — dressed up, zero rushing, my full treat.",
    accent: "#ff5d8f",
  },
  {
    id: "drums-fuchka",
    code: "SAHELI-02",
    emoji: "🍗",
    title: "Drums of Heaven & Fuchka Feast",
    description:
      "All the Chicken Drums of Heaven and crispy fuchke your heart desires — whenever you say the word!",
    accent: "#ffd166",
  },
];

export const TWENTY_THREE_REASONS: string[] = [
  "The way your eyes light up whenever a birthday cake arrives.",
  "Your adorable, unstoppable dramatic pout that always wins every argument.",
  "How effortlessly stunning you look in your green and crimson saree.",
  "Every single day since 20 August 2022 has felt brighter because of you.",
  "Your laugh — my favorite sound in the entire cosmos.",
  "The way you look back over your shoulder with that heart-melting smile.",
  "How kind and fiercely caring you are to the people you love.",
  "Our late-night talks where hours vanish like seconds.",
  "The little flower-tucked moments that feel like scenes from a film.",
  "How you turn ordinary afternoons into core memories.",
  "Your patience, your warmth, and the peace I feel just holding your hand.",
  "The sparkle in your voice when you're excited about something small.",
  "How you've grown since we first started our journey together in 2022.",
  "Your strength on hard days and your softness on quiet ones.",
  "The way we can say everything without saying a single word.",
  "Every photo of you that somehow makes my heart skip a beat again.",
  "Your style — from comfy heart shirts to timeless festive glam.",
  "How safe, understood, and at home I feel whenever I'm with you.",
  "The silly inside jokes only the two of us will ever understand.",
  "Your honesty, your gentle heart, and your radiant confidence at 23.",
  "Every anniversary we've celebrated and all the decades waiting ahead.",
  "Simply because you are Saheli Paul — one of one, irreplaceable.",
  "And because loving you is the easiest, luckiest thing I've ever done.",
];

export const LOVE_LETTER_PARAGRAPHS = [
  "My dearest Saheli,",
  "On 29 November 2003, the universe quietly became infinitely warmer — and on 20 August 2022, my own universe found its center when our story began.",
  "Watching you step into 23 feels like watching starlight turn into sunrise. Through more than four years of laughter, little pouts, celebrations, quiet evenings, and growing up side by side, you remain my favorite adventure and my safest home.",
  "I built this little corner of the internet so every time you scroll through it, you see yourself the way I see you every single day: radiant, unforgettable, deeply cherished, and surrounded by magic.",
  "Happy 23rd Birthday, Saheli Paul. May this year bring you every dream your heart quietly wishes for — and may I get to celebrate every single one right next to you.",
];
