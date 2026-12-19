import {
  FaBolt,
  FaCode,
} from "react-icons/fa";
import {
  SiChartdotjs,
  SiCloudinary,
  SiDaisyui,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFramer,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedux,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { MdSecurity } from "react-icons/md";

export const fallbackProjects = [
  {
    _id: "p1",
    name: "DevSphere - Developer Community Platform",
    description:
      "A full-stack social platform for developers featuring technical article publishing, interactive code snippets, bookmarking, and discussion threads.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    category: "Full Stack",
    tech: ["Next.js 15", "React", "MongoDB", "Tailwind CSS", "Better Auth"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: true,
    updatedAt: "2026-08-28T18:00:00.000Z",
  },
  {
    _id: "p2",
    name: "ShopVibe - Modern E-Commerce Platform",
    description:
      "Modern e-commerce store with product filtering, cart drawer, checkout workflow, Stripe payment gateway, and responsive dashboard.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    category: "Full Stack",
    tech: ["React.js", "Node.js", "Express.js", "Redux Toolkit", "MongoDB"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: true,
    updatedAt: "2026-08-27T12:00:00.000Z",
  },
  {
    _id: "p3",
    name: "TaskSync - Team Task Management Dashboard",
    description:
      "Collaborative task management tool with drag-and-drop kanban boards, priority tagging, analytics chart reporting, and real-time status updates.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop",
    category: "Frontend",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Chart.js", "DaisyUI"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: true,
    updatedAt: "2026-08-26T10:00:00.000Z",
  },
  {
    _id: "p4",
    name: "PulseUI - SaaS Landing & Component System",
    description:
      "Ultra-modern SaaS landing page with dark glassmorphic design, smooth GSAP animations, pricing calculators, and responsive interactive elements.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    category: "Frontend",
    tech: ["React.js", "GSAP", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: false,
    updatedAt: "2026-08-25T08:00:00.000Z",
  },
  {
    _id: "p5",
    name: "LearnNest - Educational Course Hub",
    description:
      "Online learning platform allowing students to browse curated video tutorials, track quiz progress, download notes, and receive certificates.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop",
    category: "Full Stack",
    tech: ["Next.js", "MongoDB", "Express", "Node.js", "Tailwind"],
    github: "https://github.com/mdantormia1779-dev",
    live: "https://mdantormia.vercel.app",
    featured: false,
    updatedAt: "2026-08-24T06:00:00.000Z",
  },
];

const TECH_ICON_MAP = [
  { match: "next", Icon: SiNextdotjs },
  { match: "react", Icon: SiReact },
  { match: "mongo", Icon: SiMongodb },
  { match: "postgres", Icon: SiPostgresql },
  { match: "neon", Icon: SiPostgresql },
  { match: "mysql", Icon: SiMysql },
  { match: "prisma", Icon: SiPrisma },
  { match: "supabase", Icon: SiSupabase },
  { match: "firebase", Icon: SiFirebase },
  { match: "cloudinary", Icon: SiCloudinary },
  { match: "stripe", Icon: SiStripe },
  { match: "expo", Icon: SiExpo },
  { match: "nest", Icon: SiNestjs },
  { match: "vercel", Icon: SiVercel },
  { match: "javascript", Icon: SiJavascript },
  { match: "tailwind", Icon: SiTailwindcss },
  { match: "node", Icon: SiNodedotjs },
  { match: "express", Icon: SiExpress },
  { match: "redux", Icon: SiRedux },
  { match: "typescript", Icon: SiTypescript },
  { match: "chart", Icon: SiChartdotjs },
  { match: "daisy", Icon: SiDaisyui },
  { match: "gsap", Icon: FaBolt },
  { match: "framer", Icon: SiFramer },
  { match: "auth", Icon: MdSecurity },
];

export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]";

export const getTechIcon = (techName = "") => {
  const lower = techName.toLowerCase();
  const found = TECH_ICON_MAP.find((item) => lower.includes(item.match));
  return found ? found.Icon : FaCode;
};

export const sortProjectsByRecent = (projects = []) => {
  if (!Array.isArray(projects)) return [];
  return [...projects].sort((a, b) => {
    const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
    const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
    if (dateA && dateB && dateA !== dateB) return dateB - dateA;

    const createA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const createB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    if (createA && createB && createA !== createB) return createB - createA;

    if (
      typeof a._id === "string" &&
      typeof b._id === "string" &&
      a._id.length === 24 &&
      b._id.length === 24
    ) {
      return b._id.localeCompare(a._id);
    }

    return 0;
  });
};

const pick = (project, keys) => {
  for (const key of keys) {
    const value = project?.[key];
    if (value !== undefined && value !== null && value !== "") return value;
  }
  return "";
};

const getImage = (project) => {
  const value = pick(project, [
    "image",
    "thumbnail",
    "img",
    "imageUrl",
    "photo",
    "cover",
    "screenshot",
    "images",
  ]);
  if (Array.isArray(value)) {
    const first = value[0];
    return typeof first === "string" ? first : first?.url || "";
  }
  if (value && typeof value === "object") return value.url || value.src || "";
  return value || "";
};

const getTech = (project) => {
  const value = pick(project, [
    "technologies",
    "techStack",
    "tech",
    "tags",
    "stack",
    "tools",
  ]);
  if (Array.isArray(value)) return value.map(String);
  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
};

export const getProject = (project) => ({
  title: pick(project, ["title", "name", "projectName"]) || "Untitled project",
  description: pick(project, [
    "description",
    "shortDescription",
    "desc",
    "summary",
  ]),
  image: getImage(project),
  tech: getTech(project),
  live: pick(project, [
    "liveLink",
    "liveUrl",
    "live",
    "demo",
    "demoLink",
    "liveDemo",
    "link",
    "url",
  ]),
  github: pick(project, [
    "githubLink",
    "github",
    "githubUrl",
    "repo",
    "repoLink",
    "sourceCode",
    "gitHub",
  ]),
  category: [].concat(pick(project, ["category", "type"]) || []).join(", "),
});

export const matchesCategory = (project, category) => {
  if (category === "All") return true;
  const { category: cat, tech, title } = getProject(project);
  const haystack = `${cat} ${tech.join(" ")} ${title}`.toLowerCase();
  const wanted = category.toLowerCase();
  if (wanted === "full stack") {
    return /full[\s-]?stack|mern|node|express|mongo|prisma|postgres/.test(
      haystack
    );
  }
  return haystack.includes(wanted);
};

export const formatDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export const hostOf = (url) => {
  if (!url) return "preview";
  try {
    return new URL(url).host;
  } catch {
    return "preview";
  }
};
