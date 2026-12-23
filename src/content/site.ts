export const site = {
  name: "Badar Fiaz",
  title: "Full-stack mobile application developer",
  location: "Lahore, Pakistan",
  email: "badarfiazwork@gmail.com",
  linkedin: "https://www.linkedin.com/in/badar-fiaz/",
  github: "https://github.com/badarfiazwork-ops",
  resume: process.env.NEXT_PUBLIC_RESUME_URL || "/resume/Badar-Fiaz-Resume.pdf",
  url: process.env.NEXT_PUBLIC_SITE_URL,
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT,
  showGaps: process.env.NEXT_PUBLIC_SHOW_GAPS === "1",
  description:
    "Badar Fiaz is a full-stack mobile application developer in Lahore, working with React Native, React, Next.js, TypeScript and Node.js.",
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#expertise", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];
