export const logicGates = {
  AND: {
    expression: "Y = A ∧ B",
    description: "The output is HIGH only when both inputs are HIGH.",
    evaluate: (a, b) => a & b,
  },
  OR: {
    expression: "Y = A ∨ B",
    description: "The output is HIGH when at least one input is HIGH.",
    evaluate: (a, b) => a | b,
  },
  NOT: {
    expression: "Y = ¬A",
    description: "The output is the inverse of Input A. A NOT gate has one input.",
    evaluate: (a) => 1 - a,
  },
  NAND: {
    expression: "Y = ¬(A ∧ B)",
    description: "The output is LOW only when both inputs are HIGH.",
    evaluate: (a, b) => 1 - (a & b),
  },
  NOR: {
    expression: "Y = ¬(A ∨ B)",
    description: "The output is HIGH only when both inputs are LOW.",
    evaluate: (a, b) => 1 - (a | b),
  },
  XOR: {
    expression: "Y = A ⊕ B",
    description: "The output is HIGH when the inputs differ.",
    evaluate: (a, b) => a ^ b,
  },
  XNOR: {
    expression: "Y = ¬(A ⊕ B)",
    description: "The output is HIGH when the inputs match.",
    evaluate: (a, b) => 1 - (a ^ b),
  },
};

const unaryInputs = [[0], [1]];
const binaryInputs = [[0, 0], [0, 1], [1, 0], [1, 1]];

export function getTruthTable(gateName) {
  const inputs = gateName === "NOT" ? unaryInputs : binaryInputs;
  const { evaluate } = logicGates[gateName];

  return inputs.map(([a, b]) => ({ a, b, output: evaluate(a, b) }));
}
