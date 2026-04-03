export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string[];
  date: string;
  author: string;
};

export type BlogCategory = {
  slug: string;
  name: string;
  parent?: string; 
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "tech", name: "Technology" },
  { slug: "design", name: "Design" },
  { slug: "life", name: "Life" },
  { slug: "react", name: "React", parent: "tech" },
  { slug: "nextjs", name: "Next.js", parent: "tech" },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "mastering-nextjs-15-app-router",
    title: "Mastering the Next.js 15 App Router",
    excerpt: "A deep dive into server actions, partial prerendering, and the new caching defaults in Next.js 15.",
    content: "Next.js 15 introduces several breaking changes and optimizations. This post covers how to transition your layouts and leverage the latest Server Components features for better performance.",
    category: ["tech", "nextjs"],
    date: "2026-03-15",
    author: "Your Name",
  },
  {
    id: "2",
    slug: "advanced-react-patterns-for-scalability",
    title: "Advanced React Patterns for Scalability",
    excerpt: "Exploring Compound Components, Render Props, and Higher-Order Components in modern React development.",
    content: "When building large-scale applications, simple prop drilling isn't enough. We explore how to build reusable, accessible UI components that stay maintainable as your team grows.",
    category: ["tech", "react"],
    date: "2026-03-10",
    author: "Your Name",
  },
  {
    id: "3",
    slug: "ux-principles-for-developer-tools",
    title: "UX Principles for Developer Tools",
    excerpt: "How to design intuitive interfaces for complex technical systems and CLI tools.",
    content: "Designing for developers requires a different mindset. Focus on high-signal data, keyboard shortcuts, and reducing cognitive load through clean, minimal UI design.",
    category: ["design", "tech"],
    date: "2026-02-28",
    author: "Your Name",
  },
  {
    id: "4",
    slug: "building-privacy-first-chat-logic",
    title: "Building Privacy-First Chat Logic",
    excerpt: "Implementing end-to-end encryption and anonymous messaging systems using modern web standards.",
    content: "Privacy shouldn't be an afterthought. This post breaks down the architecture of secure messaging, focusing on Web Crypto API and stateless session management.",
    category: ["tech"],
    date: "2026-02-15",
    author: "Your Name",
  },
  {
    id: "5",
    slug: "the-psychology-of-minimalist-web-design",
    title: "The Psychology of Minimalist Web Design",
    excerpt: "Why reducing visual noise leads to higher conversion rates and better user retention.",
    content: "Minimalism is more than just white space. It's about directing user attention. We look at how spacing, typography, and contrast dictate the user journey.",
    category: ["design"],
    date: "2026-01-20",
    author: "Your Name",
  },
  {
    id: "6",
    slug: "navigating-the-technopreneurship-ecosystem",
    title: "Navigating the Technopreneurship Ecosystem",
    excerpt: "Practical advice on transitioning from a software engineer to a technical founder.",
    content: "Building the product is only half the battle. Understanding the business model canvas, market fit, and roundabout production is essential for any modern tech founder.",
    category: ["life", "tech"],
    date: "2026-01-05",
    author: "Your Name",
  },
];