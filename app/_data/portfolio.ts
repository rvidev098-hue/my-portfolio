export const portfolio = {
  name: "RAvi",
  title: "Full Stack Developer",
  tagline: "I build thoughtful digital experiences — from polished UIs to scalable backends.",
  email: "hello@ravikumar.dev",
  location: "India",
  social: {
    github: "https://github.com/ravikumar",
    linkedin: "https://www.linkedin.com/in/ravi-kumar-642101324/",
    // twitter: "https://twitter.com/ravikumar",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  about: {
    heading: "About Me",
    paragraphs: [
      "I'm a developer who cares about clean code, clear UX, and shipping things that work. I enjoy turning complex problems into simple, reliable software.",
      "When I'm not coding, you'll find me exploring new tools, contributing to open source, or learning something new in tech.",
    ],
    highlights: [
      { label: "Years of experience", value: "1+" },
      { label: "Projects shipped", value: "15+" },
      { label: "Technologies", value: "10+" },
    ],
  },
  skills: [
    {
      category: "Frontend",
      items: ["React", "Next.js", "TypeScript", "HTML/CSS", "Sass", "Bootstrap", "Tailwind CSS"],
    },
    {
      category: "Backend",
      items: ["Node.js", "REST APIs", "MongoDB", "Express"],
    },
    {
      category: "Tools",
      items: ["Github" , "Vercel", "Figma", "VS Code"],
    },
  ],
  projects: [
    {
      title: "TaskFlow",
      description:
        "A collaborative task management app with real-time updates, drag-and-drop boards, and team workspaces.",
      tags: ["Next.js", "TypeScript", "PostgreSQL", "WebSockets"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      title: "DevMetrics",
      description:
        "Developer analytics dashboard that tracks productivity, code quality, and deployment frequency.",
      tags: ["React", "Node.js", "Chart.js", "Redis"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      title: "WeatherLens",
      description:
        "Beautiful weather app with location-based forecasts, interactive maps, and severe weather alerts.",
      tags: ["React Native", "OpenWeather API", "Geolocation"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      title: "Blog CMS",
      description:
        "Headless CMS for technical blogs with markdown support, syntax highlighting, and SEO optimization.",
      tags: ["Next.js", "MDX", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
  ],
  experience: [
    {
      role: "Junior Frontend Developer",
      company: "NEXAID Technologies",
      period: "Six Months",
      description:
        "Developed responsive user interfaces using React.js, Next.js, and Tailwind CSS. Collaborated with senior developers to implement new features, fix bugs, and improve application performance while following best coding practices.",
    },
    {
      role: "Full Stack Developer",
      company: "LUME Technologies",
      period: "2025 — present",
      description:
        "Built and shipped multiple product features end-to-end. Introduced CI/CD pipelines and reduced deployment time by 60%.",
    },
  ],
};
