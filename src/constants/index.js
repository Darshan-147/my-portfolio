// Project images
import leadForge from "../assets/images/projects/LeadForge.png";
import scheduleX from "../assets/images/projects/scheduleX.png";
import myPortfolio from "../assets/images/projects/my-portfolio.png";
import CA_Portfolio from "../assets/images/projects/CA-portfolio.png";

// Achievement images
import hackathonImage from "../assets/images/achievements/hackathon.jpeg";
import chessImage from "../assets/images/achievements/chess.jpg";
import topWebDevVoiceImage from "../assets/images/achievements/top_web_dev_voice.png";

// Testimonial images
import vijayShahImage from "../assets/images/testimonials/Vijay_Shah.png";

export const HERO_CONTENT = `I'm a Full-Stack Software Engineer who enjoys turning complex problems into practical, scalable software. I build modern web applications using technologies like React, Next.js, Vue, TypeScript, and Python, with experience across backend development, databases, and cloud integrations. I'm particularly interested in building intelligent applications by combining solid software engineering principles with AI.`;

export const ABOUT_TEXT = `I'm Darshan Soni, a software engineer driven by curiosity and a constant desire to build better things. I enjoy working across the stack, understanding how systems work under the hood, and turning ideas into reliable, user-focused applications.
Beyond development, I'm someone who enjoys learning new technologies, experimenting with ideas, and solving problems. When I'm away from my screen, you'll probably find me playing the keyboard, exploring a new chai spot on a solo date, or playing chess.`;

export const TECHNOLOGIES = [
  {
    id: "html",
    name: "HTML",
    textClass: "text-orange-500",
    hoverBorderClass: "hover:border-orange-300 dark:hover:border-orange-300",
  },
  {
    id: "css",
    name: "CSS",
    textClass: "text-blue-600",
    hoverBorderClass: "hover:border-blue-300 dark:hover:border-blue-300",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    textClass: "text-green-700",
    hoverBorderClass: "hover:border-green-400 dark:hover:border-green-400",
  },
  {
    id: "express",
    name: "Express",
    textClass: "text-gray-500",
    hoverBorderClass: "hover:border-gray-400 dark:hover:border-gray-400",
  },
  {
    id: "react",
    name: "React",
    textClass: "text-cyan-400",
    hoverBorderClass: "hover:border-cyan-200 dark:hover:border-cyan-200",
  },
  {
    id: "node",
    name: "Node",
    textClass: "text-green-500",
    hoverBorderClass: "hover:border-green-300 dark:hover:border-green-300",
  },
  {
    id: "git",
    name: "Git",
    textClass: "text-red-600",
    hoverBorderClass: "hover:border-red-300 dark:hover:border-red-300",
  },
  {
    id: "python",
    name: "Python",
    textClass: "text-yellow-400",
    hoverBorderClass: "hover:border-yellow-300 dark:hover:border-yellow-300",
  },
  {
    id: "vue",
    name: "Vue",
    textClass: "text-green-500",
    hoverBorderClass: "hover:border-green-300 dark:hover:border-green-300",
  },
  {
    id: "nextjs",
    name: "NextJS",
    textClass: "text-neutral-900 dark:text-white",
    hoverBorderClass: "hover:border-neutral-700 dark:hover:border-neutral-300",
  },
  {
    id: "fastapi",
    name: "FastAPI",
    textClass: "text-teal-500",
    hoverBorderClass: "hover:border-teal-300 dark:hover:border-teal-300",
  },
  {
    id: "supabase",
    name: "Supabase",
    textClass: "text-emerald-500",
    hoverBorderClass: "hover:border-emerald-300 dark:hover:border-emerald-300",
  },
  {
    id: "postgres",
    name: "Postgres",
    textClass: "text-sky-600 dark:text-sky-400",
    hoverBorderClass: "hover:border-sky-400 dark:hover:border-sky-300",
  },
  {
    id: "aws",
    name: "AWS",
    textClass: "text-amber-500",
    hoverBorderClass: "hover:border-amber-300 dark:hover:border-amber-300",
  },
  {
    id: "docker",
    name: "Docker",
    textClass: "text-blue-500",
    hoverBorderClass: "hover:border-blue-300 dark:hover:border-blue-300",
  },
  {
    id: "claude-mcp",
    name: "Claude Code & MCP",
    textClass: "text-orange-400",
    hoverBorderClass: "hover:border-orange-300 dark:hover:border-orange-300",
  },
  {
    id: "codex",
    name: "Codex",
    textClass: "text-neutral-800 dark:text-neutral-100",
    hoverBorderClass: "hover:border-neutral-500 dark:hover:border-neutral-300",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    textClass: "text-indigo-500 dark:text-indigo-400",
    hoverBorderClass: "hover:border-indigo-400 dark:hover:border-indigo-300",
  },
];

export const EXPERIENCES = [
  {
    year: "April 2025 ~ August 2026",
    role: "Associate Software Engineer",
    company: "V2Solutions",
    url: "https://www.v2solutions.com/",
    description: [
      "Worked as a frontend developer on Vue for America's No. 3 retail mortgage company. Improved frontend performance by ~20% by refactoring components and optimizing state management. Reduced UI defects by ~30% by integrating QA validation early in the development lifecycle.",

      "Worked on building an AI Powered Error Monitoring platform where I implemented authentication and repository fetching using PATs and API tokens for version control and source code management platforms. Automated SCM error scans to fetch high-priority issues, create tickets, and manage pull requests.",
    ],
    technologies: [
      "Vue",
      "TypeScript",
      "GenAI",
      "React",
      "JavaScript",
      "FastAPI",
    ],
  },
  {
    year: "May 2024 ~ July 2024",
    role: "Frontend Web Developer Intern",
    company: "Drop Techno Lab",
    url: "https://www.droptechnolab.com",
    description: [
      "Designed and developed 7+ responsive website sections across multiple pages. Integrated CDNs and third-party libraries to accelerate development and enhance website functionality. Leveraged Bootstrap utility classes to implement responsive and mobile-friendly layouts. Developed interactive slideshow galleries using carousel libraries such as Slick Slider.",
    ],
    technologies: ["HTML", "CSS", "Bootstrap", "Javascript", "jQuery"],
  },
];

export const PROJECTS = [
  {
    title: "LeadForge — AI embedded B2B Lead Generation Platform",
    image: leadForge,
    description:
      "Developed an intelligent lead-scoring and validation system with a Gemini-powered AI assistant that automates company discovery, website scanning, and contact information extraction. Implemented secure authentication, user-level data isolation using Supabase RLS, and private CSV exports through AWS S3 with expiring download links.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Supabase PostgreSQL",
      "Supabase Auth",
      "Row-Level Security (RLS)",
      "DDGS",
      "HTTPX",
      "Beautiful Soup",
      "email-validator",
      "dnspython",
      "Hunter.io API",
      "AWS S3",
      "AWS IAM",
      "boto3",
    ],
    url: "https://leadforge-pearl.vercel.app/",
  },
  // {
  //   title: "Uber Clone",
  //   image: UberClone,
  //   description:
  //     "A clone of the Uber app that allows users to book rides, track their location, and make payments and lets drivers accept or reject the rides created by the user. This project is under development and more features may be added in the future. Stay tuned!",
  //   technologies: ["ORS Maps API", "MongoDB", "Express", "React", "NodeJS"],
  //   url: "https://github.com/Darshan-147/uber-clone",
  // },
  {
    title: "Chartered Accountant's Portfolio Website",
    image: CA_Portfolio,
    description:
      "Developed and deployed a responsive website having ~99% Lighthouse score showcasing professional services, profile details, and client contact options. Integrated EmailJS-powered contact functionality with reusable MERN components for a clean, user-friendly experience.",
    technologies: ["MongoDB", "Express", "ReactJS", "NodeJS", "EmailJS"],
    url: "https://ca-narendra-soni-website.vercel.app",
  },
  {
    title: "ScheduleX - CPU Algo Scheduler",
    image: scheduleX,
    description:
      "A fully functional simulator that demonstrates and implements usage of different CPU scheduling algorithms. Herein, 4 such algorithms have been implemented.",
    technologies: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com/Darshan-147/ScheduleX-OS-Project",
  },
  {
    title: "Darshan's Portfolio",
    image: myPortfolio,
    description:
      "A personal portfolio website showcasing my projects, skills, and contact information. Recursion exists :)",
    technologies: ["HTML", "CSS", "React", "Tailwind CSS"],
    url: "https://portfolio-of-darshansoni.vercel.app/",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "Top 5 / 125 teams in Ingenious Hackathon 6.0",
    date: "March 2025",
    image: hackathonImage,
    description:
      "Built a full-stack ML platform to assess farmer loan eligibility using real-world inputs by integrating an XGBoost model via a Flask API for real-time predictions. Developed a multilingual UI (6+ languages) to improve accessibility and usability. Designed a domain-specific chatbot with text-to-speech support.",
  },
  {
    title: "1st Runner-Up – YMCA Chess Championship ",
    date: "2023",
    image: chessImage,
  },
  {
    title: 'Recognized as the "Top Web Development Voice" on LinkedIn (2×)',
    date: "August 2024, November 2024",
    image: topWebDevVoiceImage,
  },
  {
    title: "Merit-Cum-Means UG Scholar (2x)",
    date: "2022",
    description: "Earned 25% of the 4-year tuition fee.",
    image: "",
  },
];

export const TESTIMONIALS = [
  {
    id: "vijay-shah",
    name: "Vijay Shah",
    designation: "CEO, V2Solutions",
    image: vijayShahImage,
    quote: [
      "Darshan joined V2Solutions straight out of college, and over the year he was with us, I got to know him personal, not just through updates from his manager, but through real conversations. What stood out to me first was his curiosity. He asked good questions, wanted to understand why something mattered and not just what needed to get done, and picked things up fast. That's hard to teach.",
      "He is also diligent. He shows up and does the work, consistently, without needing to be managed or reminded. That's rare this early in a career, and it's why people trusted him with real responsibility so quickly.",
      "Beyond the work itself, what stayed with me was his character: respectful, easy to work with, the kind of person who makes a team better just by being part of it. I recommend Darshan without hesitation.",
    ],
  },
];

export const CONTACT = {
  phone_number: "+91 81607 46102",
  email: "darshaninnovates@gmail.com",
};

export const calculateDuration = (range) => {
  const [startStr, endStr] = range.includes("~")
    ? range.split("~").map((s) => s.trim())
    : [range.trim(), range.trim()];

  const monthMap = {
    January: 0,
    February: 1,
    March: 2,
    April: 3,
    May: 4,
    June: 5,
    July: 6,
    August: 7,
    September: 8,
    October: 9,
    November: 10,
    December: 11,
  };

  const parseDate = (str) => {
    if (str.toLowerCase() === "present") {
      return new Date();
    }
    const [month, year] = str.split(" ");
    return new Date(Number(year), monthMap[month]);
  };

  const start = parseDate(startStr);
  const end = parseDate(endStr);

  // Difference in months
  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth()) +
    1;

  // Format as "x months" or "x years y months"
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years > 0 && remainingMonths > 0) {
    return `${years} year${years > 1 ? "s" : ""} ${remainingMonths} month${
      remainingMonths > 1 ? "s" : ""
    }`;
  } else if (years > 0) {
    return `${years} year${years > 1 ? "s" : ""}`;
  } else {
    return `${months} month${months > 1 ? "s" : ""}`;
  }
};
