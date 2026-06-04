import type { Project, JournalEntry, Stat } from './types';

export const roles = ["Creative", "Fullstack", "Founder", "Scholar"];

export const projects: Project[] = [
  {
    id: 1,
    title: "Automotive Motion",
    category: "Automotive",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
    cols: "md:col-span-7",
  },
  {
    id: 2,
    title: "Urban Architecture",
    category: "Architecture",
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80",
    cols: "md:col-span-5",
  },
  {
    id: 3,
    title: "Human Perspective",
    category: "Portrait",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    cols: "md:col-span-5",
  },
  {
    id: 4,
    title: "Brand Identity",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80",
    cols: "md:col-span-7",
  },
];

export const journalEntries: JournalEntry[] = [
  {
    id: 1,
    title: "The Art of Digital Craftsmanship",
    excerpt: "Exploring how attention to detail shapes memorable digital experiences.",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80",
    readTime: "5 min read",
    date: "Mar 15, 2026",
  },
  {
    id: 2,
    title: "Designing for Motion",
    excerpt: "How animation principles elevate user interfaces to new heights.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400&q=80",
    readTime: "4 min read",
    date: "Feb 28, 2026",
  },
  {
    id: 3,
    title: "Building Scalable Systems",
    excerpt: "Lessons learned from architecting applications that grow with users.",
    image: "https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?w=400&q=80",
    readTime: "7 min read",
    date: "Feb 10, 2026",
  },
  {
    id: 4,
    title: "The Future of Web Experiences",
    excerpt: "Predicting the next wave of digital interaction paradigms.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
    readTime: "6 min read",
    date: "Jan 25, 2026",
  },
];

export const stats: Stat[] = [
  { value: "20+", label: "Years Experience" },
  { value: "95+", label: "Projects Done" },
  { value: "200%", label: "Satisfied Clients" },
];

export const HLS_SOURCE = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";