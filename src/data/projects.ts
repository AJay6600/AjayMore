export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
  tech: string[];
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Full-stack shopping experience with cart, checkout, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    tech: ["React.js", "Node.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Finance Dashboard",
    category: "UI/UX Design",
    description: "Interactive analytics dashboard with charts, filters, and real-time data.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    tech: ["TypeScript", "React.js", "GraphQL", "PostgreSQL"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Travel App",
    category: "Mobile Development",
    description: "Cross-platform mobile app for itinerary planning and bookings.",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=400&fit=crop",
    tech: ["React Native", "Express.js", "MongoDB", "OAuth"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "AI Chat Assistant",
    category: "AI & Automation",
    description: "Conversational assistant with retrieval-augmented generation workflows.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
    tech: ["Python", "LangChain", "GenAI", "N8N"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Task Management SaaS",
    category: "Web Development",
    description: "Team collaboration tool with real-time updates and Kanban boards.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    tech: ["React.js", "Node.js", "PostgreSQL", "GraphQL"],
    github: "https://github.com",
    demo: "https://example.com",
  },
  {
    title: "Healthcare Portal",
    category: "Enterprise",
    description: "Patient management system with appointment scheduling and records.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    tech: ["TypeScript", "Express.js", "MySQL", "REST APIs"],
    github: "https://github.com",
    demo: "https://example.com",
  },
];
