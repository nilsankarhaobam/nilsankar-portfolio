import { useId } from "react";

const andShape = "M133 45 H185 A40 40 0 0 1 185 125 H133 Z";
const orShape = "M133 45 Q185 43 225 85 Q185 127 133 125 Q157 85 133 45 Z";
const notShape = "M133 45 L225 85 L133 125 Z";

const symbols = {
  AND: { path: andShape, inputX: 133 },
  OR: { path: orShape, inputX: 142 },
  NOT: { path: notShape, inputX: 133, inverted: true },
  NAND: { path: andShape, inputX: 133, inverted: true },
  NOR: { path: orShape, inputX: 142, inverted: true },
  XOR: { path: orShape, inputX: 132, exclusive: true },
  XNOR: { path: orShape, inputX: 132, inverted: true, exclusive: true },
};

const signalColors = ["#81909E", "#34D399"];

function InputTerminal({ label, value, y, endX }) {
  return (
    <g color={signalColors[value]} className="motion-safe:transition-colors">
      <path d={`M48 ${y} H${endX}`} stroke="currentColor" fill="none" />
      <circle cx="48" cy={y} r="4" fill="currentColor" />
      <text x="34" y={y} textAnchor="end" dominantBaseline="middle" stroke="none" className="fill-base-content">
        {label} {value}
      </text>
    </g>
  );
}

export default function LogicGateCircuit({ gateName, inputA, inputB, output }) {
  const id = useId();
  const gridId = `${id}-grid`;
  const titleId = `${id}-title`;
  const isNot = gateName === "NOT";
  const { path, inputX, inverted, exclusive } = symbols[gateName];

  return (
    <svg viewBox="0 0 360 170" role="img" aria-labelledby={titleId} className="block h-auto w-full rounded-xl border border-base-300 bg-base-100 font-mono text-[13px]">
      <title id={titleId}>{`${gateName} circuit. Input A ${inputA}${isNot ? "" : `, Input B ${inputB}`}, output ${output}.`}</title>
      <defs>
        <pattern id={gridId} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0 H0 V16" fill="none" className="stroke-base-content/10" />
        </pattern>
      </defs>
      <rect width="360" height="170" fill={`url(#${gridId})`} />

      <g strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <InputTerminal label="A" value={inputA} y={isNot ? 85 : 65} endX={inputX} />
        {!isNot && <InputTerminal label="B" value={inputB} y={105} endX={inputX} />}

        <path d={path} className="fill-base-100 stroke-base-content" />
        {exclusive && <path d="M123 45 Q147 85 123 125" fill="none" className="stroke-base-content" />}
        {inverted && <circle cx="229" cy="85" r="4" className="fill-base-100 stroke-base-content" />}

        <g color={signalColors[output]} className="motion-safe:transition-colors">
          <path d={`M${inverted ? 233 : 225} 85 H303`} stroke="currentColor" fill="none" />
          <circle cx="276" cy="85" r="4" fill="currentColor" />
          <text x="276" y="68" textAnchor="middle" className="fill-base-content">Y {output}</text>
          <circle cx="315" cy="85" r="17" fill="currentColor" opacity={output ? 0.22 : 0.08} />
          <circle cx="315" cy="85" r="12" stroke="currentColor" fill="currentColor" fillOpacity={output ? 0.85 : 0.16} />
        </g>
      </g>

      <text x="178" y="150" textAnchor="middle" className="fill-base-content/75">{gateName}</text>
      <text x="315" y="117" textAnchor="middle" className="fill-base-content/75">LED</text>
    </svg>
  );
}
