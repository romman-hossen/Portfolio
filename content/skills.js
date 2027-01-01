// Skills tree. Only confirmed skills. Logos are matched by name in lib/skill-icons.js.

export const skills = {
  label: { en: "/ skills", bn: "/ দক্ষতা" },
  title: { en: "My skills", bn: "আমার দক্ষতা" },

  groups: [
    {
      id: "frontend",
      name: { en: "Frontend", bn: "ফ্রন্টএন্ড" },
      items: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "React.js", "Next.js"],
    },
    {
      id: "backend",
      name: { en: "Backend", bn: "ব্যাকএন্ড" },
      items: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      id: "database",
      name: { en: "Database", bn: "ডেটাবেস" },
      items: ["MongoDB", "Mongoose"],
    },
    {
      id: "tools",
      name: { en: "Tools", bn: "টুলস" },
      items: ["Git", "GitHub"],
    },
  ],

  // DUMMY: replace with real content. Optional: what you're learning now.
  // Leave both strings empty ("") to hide the line.
  learning: {
    label: { en: "Still learning", bn: "এখনো শিখছি" },
    text: { en: "", bn: "" },
  },
};
