// Contact section, form messages, keyboard shortcuts and the 404 page.

export const contact = {
  label: { en: "/ contact", bn: "/ যোগাযোগ" },
  // DUMMY: replace with real content
  statement: {
    en: [[{ t: "Hiring a junior developer" }], [{ t: "or an intern? " }, { em: "Write" }, { t: " to me." }]],
    bn: [[{ t: "জুনিয়র ডেভেলপার বা ইন্টার্ন" }], [{ t: "খুঁজছেন? আমাকে " }, { em: "লিখুন" }, { t: "।" }]],
  },
  // DUMMY: replace with real content
  note: {
    en: "Email is fastest. The form lands in the same inbox.",
    bn: "ইমেইলই সবচেয়ে দ্রুত। ফর্মটাও একই ইনবক্সে পৌঁছায়।",
  },
  channels: { en: "Channels", bn: "মাধ্যম" },
  emailLabel: { en: "Email", bn: "ইমেইল" },
  copy: { en: "Copy email", bn: "ইমেইল কপি করুন" },
  copied: { en: "Copied. It's in your clipboard.", bn: "কপি হয়েছে।" },
  copyFailed: { en: "Couldn't copy. Select it by hand.", bn: "কপি হয়নি। হাতে সিলেক্ট করুন।" },
  form: {
    title: { en: "Or leave a note", bn: "অথবা একটা নোট রেখে যান" },
    name: { en: "Name", bn: "নাম" },
    namePh: { en: "What should I call you?", bn: "আপনাকে কী নামে ডাকব?" },
    email: { en: "Email", bn: "ইমেইল" },
    emailPh: { en: "Where I can reply", bn: "যেখানে উত্তর দেব" },
    message: { en: "Message", bn: "বার্তা" },
    messagePh: { en: "The role, the team, a link — anything helps.", bn: "পদ, টিম, একটা লিংক — যা-ই দেন, কাজে লাগবে।" },
    honeypot: { en: "Leave this field empty", bn: "এই ঘরটি খালি রাখুন" },
    submit: { en: "Send message", bn: "বার্তা পাঠান" },
    sending: { en: "Sending…", bn: "পাঠানো হচ্ছে…" },
    sent: { en: "Got it. I'll reply from mdromman417@gmail.com.", bn: "পেয়েছি। mdromman417@gmail.com থেকে উত্তর দেব।" },
    notConfigured: { en: "The form isn't wired up yet. Email works, though:", bn: "ফর্মটা এখনো চালু হয়নি। তবে ইমেইল কাজ করে:" },
    failed: { en: "Something broke on my side. Email me instead:", bn: "আমার দিকে কিছু একটা গোলমাল হয়েছে। বরং ইমেইল করুন:" },
    errors: {
      name: { en: "A name, even a short one.", bn: "একটা নাম দিন, ছোট হলেও চলবে।" },
      email: { en: "That email doesn't look right.", bn: "ইমেইলটা ঠিক মনে হচ্ছে না।" },
      message: { en: "A little more than that — 10 characters at least.", bn: "আরেকটু লিখুন — অন্তত ১০ অক্ষর।" },
    },
  },
};

export const shortcuts = {
  title: { en: "Keyboard shortcuts", bn: "কিবোর্ড শর্টকাট" },
  description: { en: "Small things for people who don't like reaching for the mouse.", bn: "যাঁরা মাউস ধরতে পছন্দ করেন না, তাঁদের জন্য।" },
  note: { en: "Off while you're typing in a field.", bn: "কোনো ঘরে লেখার সময় বন্ধ থাকে।" },
  items: [
    { keys: ["g", "a"], action: "about", label: { en: "Jump to about", bn: "পরিচয়ে যান" } },
    { keys: ["g", "w"], action: "work", label: { en: "Jump to work", bn: "কাজে যান" } },
    { keys: ["g", "s"], action: "skills", label: { en: "Jump to skills", bn: "দক্ষতায় যান" } },
    { keys: ["g", "c"], action: "contact", label: { en: "Jump to contact", bn: "যোগাযোগে যান" } },
    { keys: ["e"], action: "copy-email", label: { en: "Copy email address", bn: "ইমেইল কপি করুন" } },
    { keys: ["l"], action: "lang", label: { en: "Switch language", bn: "ভাষা বদলান" } },
    { keys: ["?"], action: "help", label: { en: "Show this sheet", bn: "এই তালিকা দেখান" } },
  ],
  emailCopied: { en: "Email copied", bn: "ইমেইল কপি হয়েছে" },
};

export const notFound = {
  code: "404",
  title: { en: "Not in the build.", bn: "বিল্ডে এটা নেই।" },
  body: {
    en: "Either the link is wrong or I renamed something and forgot. Probably the second.",
    bn: "হয় লিংকটা ভুল, নয়তো আমি কিছু একটার নাম বদলে ভুলে গেছি। সম্ভবত দ্বিতীয়টা।",
  },
  back: { en: "Back to the work", bn: "কাজের তালিকায় ফিরুন" },
  home: { en: "Home", bn: "হোম" },
};
