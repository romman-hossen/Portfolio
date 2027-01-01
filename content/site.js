// Site-wide content. Every user-facing string has { en, bn }.
// Items marked DUMMY are placeholders to replace (see docs/replace-dummy-content.md).

export const person = {
  name: { en: "Md. Romman Hossen", bn: "মো. রম্মান হোসেন" },
  shortName: { en: "Romman", bn: "রম্মান" },
  // From the CV. Used everywhere: hero (typed), footer, metadata, JSON-LD.
  role: { en: "Computer Science Student & Web Developer", bn: "কম্পিউটার সায়েন্সের শিক্ষার্থী ও ওয়েব ডেভেলপার" },
  email: "mdromman417@gmail.com",
  cv: "/cv.pdf",
  // The only place the phone number is used: the footer's WhatsApp link (owner's decision, Jan 2027).
  whatsapp: "https://wa.me/8801760320585",
  links: [
    { id: "linkedin", label: "LinkedIn", handle: "in/romman-hossen", href: "https://www.linkedin.com/in/romman-hossen" },
    { id: "github", label: "GitHub", handle: "romman-hossen", href: "https://github.com/romman-hossen" },
  ],
};

export const meta = {
  title: {
    en: "Md. Romman Hossen — Web Developer (React & Next.js)",
    bn: "মো. রম্মান হোসেন — ওয়েব ডেভেলপার (React ও Next.js)",
  },
  description: {
    en: "Final-year Computer Science diploma student building web apps with React, Next.js, Node.js and MongoDB. Looking for an entry-level role or internship.",
    bn: "কম্পিউটার সায়েন্সে ডিপ্লোমার শেষ বর্ষের শিক্ষার্থী। React, Next.js, Node.js ও MongoDB দিয়ে ওয়েব অ্যাপ বানাই। এন্ট্রি-লেভেল চাকরি বা ইন্টার্নশিপ খুঁজছি।",
  },
};

export const nav = {
  items: [
    { id: "about", label: { en: "About", bn: "পরিচয়" } },
    { id: "work", label: { en: "Work", bn: "কাজ" } },
    { id: "skills", label: { en: "Skills", bn: "দক্ষতা" } },
    { id: "contact", label: { en: "Contact", bn: "যোগাযোগ" } },
  ],
  cta: { en: "Download CV", bn: "সিভি নিন" },
  menu: { en: "Menu", bn: "মেনু" },
  close: { en: "Close", bn: "বন্ধ" },
  theme: { en: "Light theme", bn: "হালকা থিম" },
  home: { en: "Md. Romman Hossen, home", bn: "মো. রম্মান হোসেন, হোম" },
  primaryLabel: { en: "Primary", bn: "প্রধান" },
  lang: {
    en: { short: "EN", label: "Read in English" },
    bn: { short: "বাং", label: "বাংলায় পড়ুন" },
    group: { en: "Language", bn: "ভাষা" },
  },
};

export const hero = {
  // Real photo; the camera watermark at the bottom of the file is cropped by the frame.
  portrait: {
    src: "/Roman2.jpeg",
    width: 1084,
    height: 1600,
    alt: { en: "Md. Romman Hossen in a dark suit, hands clasped, looking to the side", bn: "গাঢ় স্যুট পরা মো. রম্মান হোসেন, হাত জোড় করে পাশে তাকিয়ে আছেন" },
  },
  greeting: { en: "Hello, I'm", bn: "হ্যালো, আমি" },
  // The name is the headline. `em` marks the one italic serif word.
  name: {
    en: [[{ em: "Romman" }], [{ t: "Hossen." }]],
    bn: [[{ em: "রোম্মান" }], [{ t: "হোসেন।" }]],
  },
  // Same string as person.role; typed out letter by letter (word by word in Bangla).
  get role() {
    return person.role;
  },
  // Built from the CV objective and the confirmed skills.
  sub: {
    en: "I build clean, responsive web apps with React, Next.js, Node.js and MongoDB — from the interface down to the REST API. Final-year diploma student, looking for a first role or internship where I can keep learning.",
    bn: "React, Next.js, Node.js আর MongoDB দিয়ে পরিচ্ছন্ন, রেসপন্সিভ ওয়েব অ্যাপ বানাই — ইন্টারফেস থেকে REST API পর্যন্ত। ডিপ্লোমার শেষ বর্ষে আছি; এমন একটা প্রথম চাকরি বা ইন্টার্নশিপ খুঁজছি, যেখানে শেখা থামবে না।",
  },
  location: { en: "Based in Bangladesh · UTC+6", bn: "বাংলাদেশে থাকি · UTC+6" },
  primary: { en: "View projects", bn: "প্রজেক্ট দেখুন" },
  secondary: { en: "Download CV", bn: "সিভি ডাউনলোড" },
  scroll: { en: "Scroll", bn: "নিচে নামুন" },
  status: { en: "Open to junior roles & internships", bn: "জুনিয়র পদ ও ইন্টার্নশিপের জন্য প্রস্তুত" },
};

export const footer = {
  year: "2027",
  // Update when you redeploy.
  updated: { en: "Last updated Jan 2027", bn: "সর্বশেষ হালনাগাদ জানুয়ারি ২০২৭" },
  colophon: {
    en: "Set in Schibsted Grotesk, Newsreader & IBM Plex Mono. No cookies, no trackers.",
    bn: "Schibsted Grotesk, Newsreader ও IBM Plex Mono ফন্টে সাজানো। কোনো কুকি নেই, কোনো ট্র্যাকার নেই।",
  },
  timezone: { en: "Replies in UTC+6", bn: "উত্তর দিই UTC+6 সময়ে" },
  shortcuts: { en: "for shortcuts", bn: "চাপলে শর্টকাট" },
  top: { en: "Back to top", bn: "উপরে ফিরুন" },
  contact: { en: "Contact me", bn: "যোগাযোগ করুন" },
  whatsapp: { en: "WhatsApp", bn: "হোয়াটসঅ্যাপ" },
  whatsappLabel: { en: "Message me on WhatsApp (opens in a new tab)", bn: "হোয়াটসঅ্যাপে মেসেজ দিন (নতুন ট্যাবে খুলবে)" },
  signoff: {
    en: "You scrolled all the way down. The email, in case you need it:",
    bn: "একদম নিচ পর্যন্ত চলে এসেছেন। দরকার হলে ইমেইলটা এই যে:",
  },
};

export const a11y = {
  skip: { en: "Skip to content", bn: "মূল অংশে যান" },
  external: { en: "(opens in a new tab)", bn: "(নতুন ট্যাবে খুলবে)" },
};
