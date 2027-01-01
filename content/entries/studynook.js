// Real project. "hard" and "learned" are drafts written from the code and README: rewrite them in your own words.
export const studyNook = {
  slug: "studynook",
  n: "02",
  year: "2026",
  title: { en: "StudyNook", bn: "স্টাডিনুক" },
  role: { en: "Full stack — client and server", bn: "ফুল-স্ট্যাক — ক্লায়েন্ট ও সার্ভার" },
  stack: ["Next.js", "Tailwind CSS", "Express.js", "MongoDB", "Better Auth", "REST APIs"],
  summary: {
    en: "Library study rooms you can list, search and book by the hour, with no double bookings.",
    bn: "লাইব্রেরির স্টাডি রুম: লিস্ট করা, খোঁজা আর ঘণ্টা ধরে বুক করা, একই সময়ে দুবার বুকিং ছাড়া।",
  },
  problem: {
    en: [
      "Students want a quiet room for a set time, and the people who control those rooms want to list them.",
      "The site has to stop two people booking the same room for overlapping hours, and a logged-in user must stay logged in when they reload a private page.",
    ],
    bn: [
      "শিক্ষার্থীরা নির্দিষ্ট সময়ের জন্য একটা শান্ত রুম চায়, আর যাদের হাতে রুম আছে তারা সেটা লিস্ট করতে চায়।",
      "সাইটকে আটকাতে হবে যেন একই রুম একই সময়ে দুজন বুক না করে, আর লগইন করা কেউ প্রাইভেট পেজ রিলোড করলেও যেন লগইনে না ফেরে।",
    ],
  },
  built: {
    en: [
      "A Next.js client and an Express 5 REST API on MongoDB. Anyone can browse rooms. Logged-in users add rooms, edit or delete their own listings, and book a room for a date and time slot, with the cost worked out as they pick.",
      "Search and filters run on the server with MongoDB $regex, $in and $gte / $lte: room name, amenities and an hourly-rate range. The home page shows the six newest rooms with sort() and limit().",
      "Email and password (hashed with bcrypt) or Google sign-in through Better Auth both end in a JWT signed with jose, kept in an HTTP-only cookie. The session is restored from the server on reload, so a private page never bounces to the login.",
    ],
    bn: [
      "একটা Next.js ক্লায়েন্ট আর MongoDB-র উপর একটা Express 5 REST API। যে কেউ রুম দেখতে পারে। লগইন করা ইউজার রুম যোগ করে, নিজের লিস্টিং এডিট বা ডিলিট করে, আর তারিখ ও সময় বেছে রুম বুক করে; বাছার সাথে সাথেই খরচ হিসাব হয়।",
      "খোঁজা আর ফিল্টার চলে সার্ভারে, MongoDB-র $regex, $in আর $gte / $lte দিয়ে: রুমের নাম, সুবিধা, আর ঘণ্টাপ্রতি ভাড়ার সীমা। হোম পেজে sort() আর limit() দিয়ে সবচেয়ে নতুন ছয়টা রুম।",
      "ইমেইল-পাসওয়ার্ড (bcrypt দিয়ে হ্যাশ করা) বা Better Auth দিয়ে Google লগইন, দুটোই শেষে jose দিয়ে সাইন করা একটা JWT দেয়, যা থাকে HTTP-only কুকিতে। রিলোডে সার্ভার থেকে সেশন ফিরে আসে, তাই প্রাইভেট পেজ লগইনে ফেরত পাঠায় না।",
    ],
  },
  // DUMMY: replace with real content (draft from the code: say what was actually hard for you)
  hard: {
    en: [
      "The time-conflict check. A new booking is refused with a 409 when its slot overlaps another booking for the same room on the same date, and a booking can only be cancelled while it is confirmed and not in the past.",
    ],
    bn: [
      "সময়ের সংঘাত যাচাই। নতুন বুকিংয়ের সময় যদি একই দিনে একই রুমের অন্য বুকিংয়ের সাথে মিলে যায়, সার্ভার 409 দিয়ে ফিরিয়ে দেয়। আর বুকিং বাতিল করা যায় শুধু যখন সেটা confirmed আর তারিখ পার হয়নি।",
    ],
  },
  // DUMMY: replace with real content (draft from the code)
  learned: {
    en: ["Filtering on the server instead of in the browser means the client only ever receives the rooms it shows."],
    bn: ["ব্রাউজারে না করে সার্ভারে ফিল্টার করলে ক্লায়েন্ট শুধু সেই রুমগুলোই পায়, যেগুলো সে দেখায়।"],
  },
  links: {
    live: "https://studynook-client-smoky.vercel.app",
    source: "https://github.com/romman-hossen/studynook-client",
    server: "https://github.com/romman-hossen/studynook-server",
  },
  image: { src: "/shots/studynook.png", width: 1440, height: 810 },
  alt: {
    en: "StudyNook home page: a light layout with the headline “Find Your Perfect Study Room” beside a bookshelf photo",
    bn: "স্টাডিনুকের হোম পেজ: হালকা রঙের লেআউট, বইয়ের তাকের ছবির পাশে শিরোনাম “Find Your Perfect Study Room”",
  },
};
