// Real project. "hard" and "learned" are drafts written from the code and README: rewrite them in your own words.
export const hungryMania = {
  slug: "hungrymania",
  n: "01",
  year: "2026",
  title: { en: "HungryMania", bn: "হাংরিম্যানিয়া" },
  role: { en: "Full stack — client and server", bn: "ফুল-স্ট্যাক — ক্লায়েন্ট ও সার্ভার" },
  stack: ["Next.js", "Tailwind CSS", "Express.js", "MongoDB", "Mongoose", "Better Auth"],
  summary: {
    en: "A restaurant website: customers order food and book tables, and an admin dashboard runs the rest.",
    bn: "একটা রেস্টুরেন্টের ওয়েবসাইট: কাস্টমার খাবার অর্ডার করে আর টেবিল বুক করে, বাকি সব চলে অ্যাডমিন ড্যাশবোর্ড থেকে।",
  },
  problem: {
    en: [
      "A restaurant needs two things from one site. Customers should browse the menu, order and book a table on their own. Staff should see and change all of it without touching the database.",
      "Those are really two apps on one set of data, and the admin side has to stay closed to everyone else.",
    ],
    bn: [
      "একটা রেস্টুরেন্টের একটা সাইট থেকেই দুটো জিনিস দরকার। কাস্টমার নিজে মেনু দেখবে, অর্ডার দেবে, টেবিল বুক করবে। আর স্টাফ ডাটাবেসে হাত না দিয়েই সব দেখবে ও বদলাবে।",
      "আসলে এটা একই ডাটার উপর দুটো অ্যাপ, আর অ্যাডমিনের অংশটা বাকি সবার জন্য বন্ধ থাকতে হবে।",
    ],
  },
  built: {
    en: [
      "A Next.js client and a separate Express + Mongoose server, both on Vercel, sharing one MongoDB Atlas database. Customers search the menu, order from a cart, follow their orders, rate dishes, and book or cancel a table.",
      "The admin dashboard covers orders and payment status, food items and categories, reservations, customer accounts, contact messages and an audit log of who changed what. Admin is just a role on a normal account: only admins see the link, and the server refuses everyone else even if they type the address.",
      "Better Auth checks the password and opens a session. The browser gets a short-lived JWT, renewed every 15 minutes, and sends it with each request. The server verifies it with jose and checks the session is still live, so logging out or changing the password cancels old tokens at once.",
    ],
    bn: [
      "একটা Next.js ক্লায়েন্ট আর আলাদা একটা Express + Mongoose সার্ভার, দুটোই Vercel-এ, একই MongoDB Atlas ডাটাবেস ব্যবহার করে। কাস্টমার মেনু খোঁজে, কার্ট থেকে অর্ডার দেয়, অর্ডারের অবস্থা দেখে, খাবারে স্টার দেয়, টেবিল বুক বা বাতিল করে।",
      "অ্যাডমিন ড্যাশবোর্ডে আছে অর্ডার ও পেমেন্টের অবস্থা, খাবার ও ক্যাটাগরি, রিজার্ভেশন, কাস্টমার অ্যাকাউন্ট, মেসেজ, আর কে কখন কী বদলেছে তার অডিট লগ। অ্যাডমিন মানে সাধারণ অ্যাকাউন্টে একটা রোল: লিংকটা শুধু অ্যাডমিন দেখে, আর অন্য কেউ ঠিকানা লিখে ঢুকতে চাইলেও সার্ভার আটকে দেয়।",
      "Better Auth পাসওয়ার্ড মিলিয়ে সেশন খোলে। ব্রাউজার একটা ছোট মেয়াদের JWT পায়, প্রতি ১৫ মিনিটে নতুন হয়, আর প্রতিটা রিকোয়েস্টের সাথে পাঠায়। সার্ভার jose দিয়ে সেটা যাচাই করে আর দেখে সেশন এখনো চালু কি না, তাই লগআউট বা পাসওয়ার্ড বদলালে পুরোনো টোকেন সাথে সাথে বাতিল।",
    ],
  },
  // DUMMY: replace with real content (draft from the code: say what was actually hard for you)
  hard: {
    en: [
      "Login across two deployments. The client and the server live on different addresses, so the server can't read the Better Auth session; it gets a JWT instead. Both sides must use the same BETTER_AUTH_SECRET, or no token can be made at all, because local and live share one database.",
    ],
    bn: [
      "দুটো আলাদা ডিপ্লয়মেন্টে লগইন। ক্লায়েন্ট আর সার্ভার আলাদা ঠিকানায়, তাই সার্ভার Better Auth-এর সেশন পড়তে পারে না; সে পায় একটা JWT। দুই জায়গায় একই BETTER_AUTH_SECRET না থাকলে কোনো টোকেনই বানানো যায় না, কারণ লোকাল আর লাইভ একই ডাটাবেস ব্যবহার করে।",
    ],
  },
  // DUMMY: replace with real content (draft from the code)
  learned: {
    en: ["Hiding the Admin link is only for looks. The real lock is the server checking the role on every request."],
    bn: ["অ্যাডমিন লিংক লুকানো শুধু দেখার জন্য। আসল তালা হলো প্রতিটা রিকোয়েস্টে সার্ভারের রোল যাচাই।"],
  },
  links: {
    live: "https://hungrymania.vercel.app",
    source: "https://github.com/romman-hossen/restaurant_management_client",
    server: "https://github.com/romman-hossen/restaurant_management_server",
  },
  image: { src: "/shots/hungrymania.png", width: 1440, height: 810 },
  alt: {
    en: "HungryMania home page: a dark restaurant hero with the headline “Delicious food, fresh from our kitchen”",
    bn: "হাংরিম্যানিয়ার হোম পেজ: গাঢ় রঙের রেস্টুরেন্ট হিরো, শিরোনাম “Delicious food, fresh from our kitchen”",
  },
};
