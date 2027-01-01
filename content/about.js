// About section: chapters + education. Education facts are confirmed; chapters are DUMMY copy.

export const about = {
  label: { en: "/ about", bn: "/ পরিচয়" },
  title: {
    en: [[{ t: "The short " }, { em: "version" }, { t: "." }]],
    bn: [[{ t: "সংক্ষেপে " }, { em: "আমার" }, { t: " কথা।" }]],
  },

  // DUMMY: replace with real content
  chapters: [
    {
      n: "01",
      title: { en: "How it started", bn: "শুরুটা যেভাবে" },
      body: {
        en: [
          "Diploma coursework got me writing code.",
          "Building small pages on my own, after class, is what made it stick.",
        ],
        bn: [
          "ডিপ্লোমার পড়াশোনার সূত্রে কোড লেখা শুরু।",
          "ক্লাসের পরে নিজে নিজে ছোট ছোট পেজ বানাতে গিয়েই আসলে ধরে ফেলেছি।",
        ],
      },
    },
    {
      n: "02",
      title: { en: "What I do now", bn: "এখন যা করি" },
      body: {
        en: [
          "Mostly JavaScript, on both ends.",
          "React and Next.js in the browser, Node and Express behind it, MongoDB underneath.",
          "I'd rather ship a small thing that works than plan a big one that doesn't.",
        ],
        bn: [
          "বেশিরভাগ সময় JavaScript, দুই দিকেই।",
          "ব্রাউজারে React আর Next.js, পেছনে Node আর Express, নিচে MongoDB।",
          "বড় কিছু পরিকল্পনা করে আটকে থাকার চেয়ে ছোট কিছু চালু করাই আমার পছন্দ।",
        ],
      },
    },
    {
      n: "03",
      title: { en: "What I'm still learning", bn: "যা এখনো শিখছি" },
      body: {
        en: [
          "Plenty.",
          "Writing code someone else can read without me in the room.",
          "Noticing when a component is doing too much.",
          "Estimating how long things take. I'm usually wrong, in the optimistic direction.",
        ],
        bn: [
          "অনেক কিছু।",
          "এমন কোড লেখা, যা আমি পাশে না থাকলেও অন্য কেউ পড়ে বুঝতে পারে।",
          "কখন একটা কম্পোনেন্ট বেশি কাজ করছে, সেটা ধরতে পারা।",
          "কোন কাজে কত সময় লাগবে, তা আন্দাজ করা। আমি সাধারণত ভুল করি — বেশি আশাবাদী হয়ে।",
        ],
      },
    },
  ],

  // Real photo. The source has a camera watermark strip at the bottom; the frame crops it (object position in about.jsx).
  photo: {
    src: "/Roman.jpeg",
    width: 1084,
    height: 1600,
    alt: { en: "Md. Romman Hossen in a white shirt, looking to the side", bn: "সাদা শার্ট পরা মো. রম্মান হোসেন, পাশে তাকিয়ে আছেন" },
  },

  // Confirmed real data.
  education: {
    label: { en: "/ education", bn: "/ শিক্ষা" },
    institution: { en: "Naogaon Polytechnic Institute", bn: "নওগাঁ পলিটেকনিক ইনস্টিটিউট" },
    degree: {
      en: "Diploma in Engineering, Computer Science and Technology",
      bn: "ডিপ্লোমা ইন ইঞ্জিনিয়ারিং, কম্পিউটার সায়েন্স অ্যান্ড টেকনোলজি",
    },
    semesters: 8,
    current: 8,
    cgpa: { value: "3.40", after: 7, label: { en: "CGPA 3.40 after 7 semesters", bn: "৭ সেমিস্টার শেষে সিজিপিএ ৩.৪০" } },
    expected: { en: "2027, expected", bn: "২০২৭, প্রত্যাশিত" },
    semLabel: { en: "Semester", bn: "সেমিস্টার" },
    now: { en: "now", bn: "এখন" },
    // From the CV.
    cleared: { en: "All previous semesters cleared", bn: "আগের সব সেমিস্টার উত্তীর্ণ" },
  },

  // From the CV. Honest levels, not self-ratings.
  languages: {
    label: { en: "/ languages", bn: "/ ভাষা" },
    items: [
      { name: { en: "Bangla", bn: "বাংলা" }, level: { en: "native", bn: "মাতৃভাষা" } },
      { name: { en: "English", bn: "ইংরেজি" }, level: { en: "basic conversational", bn: "মৌলিক কথোপকথন" } },
    ],
  },
};
