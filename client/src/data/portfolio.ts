export interface ProjectItem {
  id: "grama-seva" | "muchatlu";
  title: string;
  subtitle: string;
  year: string;
  tagline: string;
  stack: string[];
  highlights: string[];
  architecture: {
    label: string;
    detail: string;
  }[];
  deployment: string;
  githubUrl: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export const PROFILE = {
  fullName: "Pedapatruni Shanmukh Vardhan",
  signatureName: "Shanmukh Vardhan",
  monogram: "SV",
  role: "Full-Stack Developer & CS Undergraduate",
  location: "Bhubaneswar, India",
  phone: "+91-7780629429",
  email: "shanmukhpedapatruni007@gmail.com",
  github: "https://github.com/shannu-vardhan-02",
  linkedin: "https://linkedin.com/in/shanmukh-vardhan-pedapatruni",
  summary:
    "Computer Science undergraduate with hands-on experience building secure, real-time, full-stack applications. Comfortable across the stack — from RESTful API and database design to responsive React interfaces — with a focus on writing clean, production-ready code.",
  education: {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "International Institute of Information Technology, Bhubaneswar",
    period: "2023 – Present",
    cgpa: "8.01",
    cgpaScale: "10",
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    label: "Languages",
    items: ["C", "C++", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React.js", "Tailwind CSS", "DaisyUI", "Bootstrap", "HTML", "CSS"],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "WebSockets",
      "Socket.io",
      "JWT",
      "Middleware",
    ],
  },
  {
    id: "databases",
    label: "Databases & Performance",
    items: [
      "MongoDB",
      "MySQL",
      "Redis",
      "Query Optimization",
      "API Rate Limiting",
    ],
  },
  {
    id: "system-design",
    label: "System Design",
    items: [
      "Scalable Architectures",
      "Load Balancing",
      "Caching",
      "Database Sharding",
      "Message Queues",
      "Microservices",
      "API Design",
    ],
  },
  {
    id: "fundamentals",
    label: "CS Fundamentals",
    items: ["DSA", "OOP", "Operating Systems", "DBMS"],
  },
  {
    id: "tools",
    label: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code"],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "grama-seva",
    title: "Grama Seva",
    subtitle: "Rural Service Platform",
    year: "2026",
    tagline:
      "Connecting rural households with verified local skilled workers through geospatial matching and transparent Call & Talk Quotes.",
    stack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JWT",
      "Google OAuth",
      "Tailwind CSS",
    ],
    highlights: [
      "Built a full-stack platform connecting rural users with local skilled workers (electricians, masons, plumbers, mechanics) using the MERN stack.",
      "Implemented secure authentication with JWT and Google OAuth, enforcing role-based access control for customers, workers, and system administrators.",
      "Developed a Call & Talk Quotes feature allowing customers to directly call workers, discuss job requirements in real time, and negotiate transparent service estimates upfront.",
      "Designed MongoDB schemas with geospatial indexing to match users with nearby available workers based on location proximity, skill categories, and customer rating reviews.",
      "Established a worker-verification workflow with proof-of-work photo submissions to build trust and credibility within local communities.",
      "Deployed frontend on Vercel and backend on Render with a fast, responsive React and Tailwind CSS interface.",
    ],
    architecture: [
      {
        label: "Auth & RBAC",
        detail: "JWT + Google OAuth separating customer, worker, and admin scopes.",
      },
      {
        label: "Geospatial Search",
        detail: "MongoDB 2dsphere indexing ranking workers by distance, trade, and ratings.",
      },
      {
        label: "Trust Pipeline",
        detail: "Proof-of-work photo verification paired with upfront Call & Talk Quotes.",
      },
    ],
    deployment: "Vercel (Frontend) · Render (Backend)",
    githubUrl: "https://github.com/shannu-vardhan-02",
  },
  {
    id: "muchatlu",
    title: "muCHATlu",
    subtitle: "Real-Time Chat Application",
    year: "2025",
    tagline:
      "Low-latency real-time messaging built from scratch with Socket.io, custom HTTP-only cookie JWT auth, and abuse protection.",
    stack: [
      "Socket.io",
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Cloudinary",
      "Zustand",
      "Tailwind CSS",
      "DaisyUI",
    ],
    highlights: [
      "Developed a full-stack real-time chat application with live messaging and online/offline presence indicators using Socket.io.",
      "Built custom JWT authentication from scratch, including HTTP-only cookies and protected route middleware, with no third-party auth providers.",
      "Integrated Cloudinary for image uploads, Resend for automated welcome emails, and Arcjet for API rate limiting and abuse protection.",
      "Built a responsive UI with React, Tailwind CSS, DaisyUI, and Zustand for client-side state management.",
    ],
    architecture: [
      {
        label: "Real-Time Layer",
        detail: "Socket.io channels for instant message delivery and live presence tracking.",
      },
      {
        label: "Zero-Third-Party Auth",
        detail: "Custom JWT signing, HTTP-only cookies, and route protection middleware.",
      },
      {
        label: "Media & Guardrails",
        detail: "Cloudinary image pipeline, Resend onboarding emails, and Arcjet rate limits.",
      },
    ],
    deployment: "Full-Stack MERN + Socket.io",
    githubUrl: "https://github.com/shannu-vardhan-02",
  },
];

export const ACHIEVEMENTS = [
  {
    id: "leetcode",
    title: "300+ LeetCode Problems Solved",
    metric: 300,
    suffix: "+",
    detail:
      "Spanning arrays, strings, linked lists, trees, graphs, hashing, recursion, greedy techniques, and dynamic programming — focused on optimizing time and space complexity.",
    topics: [
      "Arrays & Strings",
      "Trees & Graphs",
      "Dynamic Programming",
      "Greedy & Hashing",
    ],
  },
  {
    id: "ai-workshop",
    title: "AI Tools Live Workshop",
    detail:
      "Completed a live workshop on AI Tools conducted by a Microsoft Certified Trainer.",
    issuer: "Microsoft Certified Trainer",
  },
];
