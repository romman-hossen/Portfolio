// Motion graphics and animated stories. Files live in /public/motion/<slug>.{mp4,jpg} and <slug>-loop.mp4
// (full film ~540p with sound, a 6 s silent loop, and a poster). Lines come from each project's own script.
// Order here = order in the reel.

export const motionGroups = [
  { key: "motion", label: { en: "Motion graphics", bn: "মোশন গ্রাফিক্স" } },
  { key: "story", label: { en: "Animated stories", bn: "অ্যানিমেটেড গল্প" } },
];

export const motionItems = [
  {
    slug: "exzazon",
    group: "motion",
    title: { en: "Exzazon — brand reveal", bn: "এক্সজাজন — ব্র্যান্ড রিভিল" },
    note: {
      en: "The logo builds itself, then the app, the social pages, the team and the website. Built in Remotion.",
      bn: "লোগো নিজে নিজে তৈরি হয়, তারপর অ্যাপ, সোশ্যাল পেজ, টিম আর ওয়েবসাইট। Remotion-এ বানানো।",
    },
    format: "9:16",
    length: "1:01",
  },
  {
    slug: "exzazon-v01",
    group: "motion",
    title: { en: "Exzazon — first cut", bn: "এক্সজাজন — প্রথম ভার্সন" },
    note: {
      en: "The first, shorter version: logo, colour palette, social card and website. Built in Remotion.",
      bn: "প্রথম, ছোট ভার্সন: লোগো, রঙের প্যালেট, সোশ্যাল কার্ড আর ওয়েবসাইট। Remotion-এ বানানো।",
    },
    format: "9:16",
    length: "0:26",
  },
  {
    slug: "gtation",
    group: "motion",
    title: { en: "Gtation — promo", bn: "জিটেশন — প্রোমো" },
    note: {
      en: "A 42-second promo for Gtation. Built in Remotion.",
      bn: "জিটেশনের জন্য ৪২ সেকেন্ডের প্রোমো। Remotion-এ বানানো।",
    },
    format: "9:16",
    length: "0:42",
  },
  {
    slug: "gtation-opening",
    group: "motion",
    title: { en: "Gtation — opening", bn: "জিটেশন — ওপেনিং" },
    note: {
      en: "A 10-second opening for Gtation. Built in Remotion.",
      bn: "জিটেশনের জন্য ১০ সেকেন্ডের ওপেনিং। Remotion-এ বানানো।",
    },
    format: "9:16",
    length: "0:10",
  },
  {
    slug: "mayer-calendar",
    group: "story",
    title: { en: "Mother's Calendar", bn: "মায়ের ক্যালেন্ডার" },
    note: {
      en: "Her calendar once had red marks on almost every day. This year, only two. Why?",
      bn: "একসময় মায়ের ক্যালেন্ডারে প্রায় প্রতিদিনই লাল দাগ থাকত। এ বছর মাত্র দুটো। কেন?",
    },
    format: "9:16",
    length: "1:39",
  },
  {
    slug: "mayer-jonmodin",
    group: "story",
    title: { en: "Mother's Birthday", bn: "মায়ের জন্মদিন" },
    note: {
      en: "He remembered everyone's birthday, except the one that mattered most.",
      bn: "ছেলেটা সবার জন্মদিন মনে রাখত, শুধু মায়ের জন্মদিনটা ছাড়া।",
    },
    format: "9:16",
    length: "1:59",
  },
  {
    slug: "mayer-tiffin-box",
    group: "story",
    title: { en: "Mother's Tiffin Box", bn: "মায়ের টিফিন বক্স" },
    note: {
      en: "Almost every day after school, Ridoy complained that his tiffin had too little food.",
      bn: "স্কুল থেকে ফিরেই রিদয় প্রায় প্রতিদিন অভিযোগ করত, টিফিনে এত কম খাবার কেন।",
    },
    format: "9:16",
    length: "1:57",
  },
  {
    slug: "mom-waiting",
    group: "story",
    title: { en: "Waiting by the Door", bn: "দরজার পাশে মায়ের অপেক্ষা" },
    note: {
      en: "However late he came home, his mother never slept. One night her chair by the door was empty.",
      bn: "ছেলেটা যত রাত করেই ফিরুক, মা ঘুমাতেন না। এক রাতে দরজার পাশে মায়ের চেয়ারটা খালি।",
    },
    format: "9:16",
    length: "2:51",
  },
  {
    slug: "mayer-purono-shari",
    group: "story",
    title: { en: "Mother's Old Sari", bn: "মায়ের পুরোনো শাড়ি" },
    note: {
      en: "On his wedding day, Rafi asks his mother not to stand beside him in her old sari.",
      bn: "নিজের বিয়ের দিন রাফি মাকে বলে, পুরোনো শাড়িটা পরে তার পাশে না দাঁড়াতে।",
    },
    format: "9:16",
    length: "2:32",
  },
  {
    slug: "babar-kouta",
    group: "story",
    title: { en: "Father's Savings Tin", bn: "বাবার কৌটা" },
    note: {
      en: "For twenty years a father saved for Umrah in one tin. A story ad for Bin Abdullah Tours & Travels.",
      bn: "কুড়ি বছর ধরে বাবা ওমরাহর জন্য একটা কৌটায় টাকা জমাতেন। বিন আবদুল্লাহ ট্যুরস অ্যান্ড ট্রাভেলসের গল্প-বিজ্ঞাপন।",
    },
    format: "9:16",
    length: "1:11",
  },
  {
    slug: "accepted",
    group: "story",
    title: { en: "Acceptance", bn: "অ্যাক্সেপটেন্স" },
    note: {
      en: "Liking someone doesn't oblige them to like you back.",
      bn: "কাউকে ভালো লাগলেই তাকেও যে ভালোবাসতে হবে, এমন কোনো কথা নেই।",
    },
    format: "9:16",
    length: "1:01",
  },
];

export const motionSection = {
  label: { en: "/ motion", bn: "/ মোশন" },
  title: { en: "Motion & animation", bn: "মোশন ও অ্যানিমেশন" },
  intro: {
    en: "Besides websites, I make motion graphics and short animated stories in Bangla. Scroll through the reel; pick one to watch it with sound.",
    bn: "ওয়েবসাইটের পাশাপাশি আমি মোশন গ্রাফিক্স আর বাংলায় ছোট অ্যানিমেটেড গল্প বানাই। রিলটা স্ক্রল করে দেখুন; যেকোনোটা বেছে নিলে শব্দসহ পুরোটা চলবে।",
  },
  watch: { en: "Watch", bn: "দেখুন" },
  close: { en: "Close", bn: "বন্ধ" },
  reelLabel: { en: "Motion and animation reel", bn: "মোশন ও অ্যানিমেশনের রিল" },
  hint: { en: "Scroll", bn: "স্ক্রল করুন" },
};
