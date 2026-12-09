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
const diagramWidth = 360;
const diagramHeight = 170;
const terminalX = 48;

function InteractiveSignal({ value, nodeY, gateY, endX }) {
  return (
    <path d={`M${terminalX} ${nodeY} H92 V${gateY} H${endX}`} fill="none" stroke={signalColors[value]} className={value ? "drop-shadow-[0_0_4px_#34D399] motion-safe:transition-colors" : "motion-safe:transition-colors"} />
  );
}

function TerminalButton({ label, value, y, onToggle }) {
  return (
    <button type="button" aria-label={`Input ${label}`} aria-pressed={value === 1} onClick={() => onToggle(label)} style={{ left: `${terminalX / diagramWidth * 100}%`, top: `${y / diagramHeight * 100}%` }} className="absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-sky-300">
      <span aria-hidden="true" className={value ? "rounded-full border border-emerald-300 bg-emerald-950 px-2 py-1 font-mono text-xs font-semibold whitespace-nowrap text-emerald-200 shadow-[0_0_8px_#34D399] motion-safe:transition-colors" : "rounded-full border border-slate-500 bg-base-200 px-2 py-1 font-mono text-xs font-semibold whitespace-nowrap text-slate-300 motion-safe:transition-colors"}>
        {label} {value}
      </span>
    </button>
  );
}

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

export default function LogicGateCircuit({ gateName, inputA, inputB, output, onToggleInput }) {
  const id = useId();
  const gridId = `${id}-grid`;
  const titleId = `${id}-title`;
  const isNot = gateName === "NOT";
  const { path, inputX, inverted, exclusive } = symbols[gateName];
  const gateAY = isNot ? 85 : 65;
  const nodeAY = isNot ? 85 : 45;
  const nodeBY = 125;

  const diagram = (
    <svg viewBox={`0 0 ${diagramWidth} ${diagramHeight}`} role="img" aria-labelledby={titleId} className={onToggleInput ? "block h-auto w-full rounded-xl bg-base-100 font-mono text-[13px]" : "block h-auto w-full rounded-xl border border-base-300 bg-base-100 font-mono text-[13px]"}>
      <title id={titleId}>{`${gateName} circuit. Input A ${inputA}${isNot ? "" : `, Input B ${inputB}`}, output ${output}.`}</title>
      <defs>
        <pattern id={gridId} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0 H0 V16" fill="none" className="stroke-base-content/10" />
        </pattern>
      </defs>
      <rect width="360" height="170" fill={`url(#${gridId})`} />

      <g strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {onToggleInput ? (
          <>
            <InteractiveSignal value={inputA} nodeY={nodeAY} gateY={gateAY} endX={inputX} />
            {!isNot && <InteractiveSignal value={inputB} nodeY={nodeBY} gateY={105} endX={inputX} />}
          </>
        ) : (
          <>
            <InputTerminal label="A" value={inputA} y={gateAY} endX={inputX} />
            {!isNot && <InputTerminal label="B" value={inputB} y={105} endX={inputX} />}
          </>
        )}

        <path d={path} className="fill-base-100 stroke-base-content" />
        {exclusive && <path d="M123 45 Q147 85 123 125" fill="none" className="stroke-base-content" />}
        {inverted && <circle cx="229" cy="85" r="4" className="fill-base-100 stroke-base-content" />}

        <g color={signalColors[output]} className="motion-safe:transition-colors">
          <path d={`M${inverted ? 233 : 225} 85 H303`} stroke="currentColor" fill="none" />
          <circle cx="276" cy="85" r="4" fill="currentColor" />
          <text x="276" y="68" textAnchor="middle" className="fill-base-content">{onToggleInput ? `Y = ${output}` : `Y ${output}`}</text>
          <circle cx="315" cy="85" r="17" fill="currentColor" opacity={output ? 0.22 : 0.08} />
          <circle cx="315" cy="85" r="12" stroke="currentColor" fill="currentColor" fillOpacity={output ? 0.85 : 0.16} />
        </g>
      </g>

      <text x="178" y="150" textAnchor="middle" className="fill-base-content/75">{gateName}</text>
      <text x="315" y="117" textAnchor="middle" className="fill-base-content/75">LED</text>
    </svg>
  );

  if (!onToggleInput) return diagram;

  return (
    <div className="rounded-xl border border-base-300 bg-base-100">
      <div className="relative">
        {diagram}
        <TerminalButton label="A" value={inputA} y={nodeAY} onToggle={onToggleInput} />
        {!isNot && <TerminalButton label="B" value={inputB} y={nodeBY} onToggle={onToggleInput} />}
      </div>
    </div>
  );
}
