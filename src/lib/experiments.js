import { laboratories } from "./laboratories.js";

const laboratoryId = "electronics";

export const experiments = [
  {
    id: "ELE-001",
    title: "Digital Logic Gate Simulator",
    description: "Test seven logic gates with binary inputs and compare the circuit output with each gate’s truth table.",
    laboratoryId,
    category: "Digital Electronics",
    href: `${laboratories[laboratoryId].href}/logic-gates`,
    difficulty: "Beginner",
    accent: laboratories[laboratoryId].accent,
  },
  {
    id: "MAT-001",
    title: "Numerology Calculator",
    description: "Explore the numerical patterns behind names and numbers.",
    laboratoryId: "mathematics",
    category: "Exploratory Tools",
    href: `${laboratories.mathematics.href}/numerology`,
    difficulty: "Beginner",
    accent: "#C5A568",
    exploratory: true,
  },
];
