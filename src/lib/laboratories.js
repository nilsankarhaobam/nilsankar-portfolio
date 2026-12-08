import { Atom, Brain, Calculator, ChartNoAxesCombined, CodeXml, Cpu } from "lucide-react";

export const laboratories = {
  electronics: {
    name: "Electronics",
    href: "/labs/electronics",
    icon: Cpu,
    accent: "#38BDF8",
    description: "Explore circuits, digital logic and electronic systems.",
  },
  programming: {
    name: "Programming",
    href: "/labs/programming",
    icon: CodeXml,
    accent: "#A78BFA",
    description: "Explore algorithms, coding and software engineering.",
  },
  mathematics: {
    name: "Mathematics",
    href: "/labs/mathematics",
    icon: Calculator,
    accent: "#FBBF24",
    description: "Explore numbers, equations and mathematical models.",
  },
  physics: {
    name: "Physics",
    href: "/labs/physics",
    icon: Atom,
    accent: "#34D399",
    description: "Explore motion, energy and natural phenomena.",
  },
  business: {
    name: "Business",
    href: "/labs/business",
    icon: ChartNoAxesCombined,
    accent: "#FB923C",
    description: "Explore finance, management and business analytics.",
  },
  aiDataScience: {
    name: "AI & Data Science",
    href: "/labs/ai-data-science",
    icon: Brain,
    accent: "#F472B6",
    description: "Explore machine learning, data and intelligence.",
  },
};
