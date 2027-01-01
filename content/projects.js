// Work section + case study labels. Entries live in content/entries/, one file per project.
// Order here = order on the page.
import { hungryMania } from "./entries/hungrymania";
import { studyNook } from "./entries/studynook";

export const entries = [hungryMania, studyNook];

export const work = {
  label: { en: "/ work", bn: "/ কাজ" },
  title: { en: "Selected work", bn: "বাছাই করা কাজ" },
  intro: {
    en: "Two recent projects, newest first. Both are full stack: a Next.js client, an Express API and MongoDB. Each has a short write-up.",
    bn: "সাম্প্রতিক দুটো প্রজেক্ট, নতুনটা আগে। দুটোই ফুল-স্ট্যাক: Next.js ক্লায়েন্ট, Express API আর MongoDB। প্রতিটার সাথে ছোট একটা লেখা আছে।",
  },
  columns: {
    index: { en: "No.", bn: "নং" },
    title: { en: "Project", bn: "প্রজেক্ট" },
    stack: { en: "Stack", bn: "প্রযুক্তি" },
    year: { en: "Year", bn: "সাল" },
  },
  open: { en: "Read the write-up", bn: "বিস্তারিত পড়ুন" },
};

export const caseStudy = {
  back: { en: "All work", bn: "সব কাজ" },
  meta: {
    role: { en: "Role", bn: "ভূমিকা" },
    stack: { en: "Stack", bn: "প্রযুক্তি" },
    year: { en: "Year", bn: "সাল" },
    links: { en: "Links", bn: "লিংক" },
  },
  parts: [
    { key: "problem", label: { en: "Problem", bn: "সমস্যা" } },
    { key: "built", label: { en: "What I built", bn: "যা বানিয়েছি" } },
    { key: "hard", label: { en: "What was hard", bn: "যা কঠিন ছিল" } },
    { key: "learned", label: { en: "What I learned", bn: "যা শিখেছি" } },
  ],
  linksPart: { en: "Links", bn: "লিংক" },
  live: { en: "Live site", bn: "লাইভ সাইট" },
  source: { en: "Client code", bn: "ক্লায়েন্ট কোড" },
  server: { en: "Server code", bn: "সার্ভার কোড" },
  placeholderLink: { en: "link coming soon", bn: "লিংক শিগগিরই" },
  next: { en: "Next entry", bn: "পরের প্রজেক্ট" },
  first: { en: "Back to the first entry", bn: "প্রথম প্রজেক্টে ফিরুন" },
  progress: { en: "Reading progress", bn: "পড়ার অগ্রগতি" },
};
