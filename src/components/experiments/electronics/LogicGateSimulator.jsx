"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { getTruthTable, logicGates } from "@/lib/electronics/logicGates";
import LogicGateCircuit from "./LogicGateCircuit";

function BinaryInput({ label, value, onChange }) {
  return (
    <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-base-300 bg-base-100 px-3 text-sm">
      <span>{label}</span>
      <input type="checkbox" checked={value === 1} onChange={(event) => onChange(Number(event.target.checked))} className="toggle toggle-sm checked:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-2" />
      <span aria-hidden="true" className="font-mono">{value}</span>
    </label>
  );
}

export default function LogicGateSimulator() {
  const [gateName, setGateName] = useState("AND");
  const [inputA, setInputA] = useState(0);
  const [inputB, setInputB] = useState(0);
  const gate = logicGates[gateName];
  const isNot = gateName === "NOT";
  const output = gate.evaluate(inputA, inputB);

  function reset() {
    setGateName("AND");
    setInputA(0);
    setInputB(0);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <section aria-labelledby="simulator-heading" className="rounded-2xl border border-base-300 bg-base-200 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <h2 id="simulator-heading" className="text-xl font-semibold">Interactive simulator</h2>
          <button type="button" onClick={reset} className="btn btn-ghost min-h-11 focus-visible:outline-2">
            <RotateCcw size={16} aria-hidden="true" />
            Reset
          </button>
        </div>

        <div className="mb-4 mt-3 flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-2 text-sm font-medium">
            Logic gate
            <select value={gateName} onChange={(event) => setGateName(event.target.value)} className="select min-h-11 w-28 bg-base-100 focus-visible:outline-2">
              {Object.keys(logicGates).map((name) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <BinaryInput label="Input A" value={inputA} onChange={setInputA} />
          {!isNot && <BinaryInput label="Input B" value={inputB} onChange={setInputB} />}
        </div>

        <LogicGateCircuit gateName={gateName} inputA={inputA} inputB={inputB} output={output} />

        <p className="mt-4 text-sm font-semibold">
          <output aria-live="polite">Output Y = {output} · Logic {output ? "HIGH" : "LOW"}</output>
        </p>
      </section>

      <section aria-labelledby="gate-heading" className="rounded-2xl border border-base-300 bg-base-200 p-4 sm:p-6">
        <h2 id="gate-heading" className="text-xl font-semibold">{gateName} gate</h2>
        <p className="mt-2 leading-relaxed text-base-content/75">{gate.description}</p>
        <p className="mt-3 inline-block rounded-lg bg-base-100 px-3 py-2 font-mono text-sm text-sky-300">{gate.expression}</p>

        <table className="mt-4 w-full text-center text-sm">
          <caption className="pb-2 text-left font-semibold">{gateName} truth table</caption>
          <thead className="border-b border-base-300 text-base-content/75">
            <tr>
              <th scope="col" className="p-2">A</th>
              {!isNot && <th scope="col" className="p-2">B</th>}
              <th scope="col" className="p-2">Y</th>
              <th scope="col" className="p-2"><span className="sr-only">Input match</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-base-300 font-mono">
            {getTruthTable(gateName).map(({ a, b, output: rowOutput }) => {
              const isCurrent = a === inputA && (isNot || b === inputB);

              return (
                <tr key={`${a}-${b}`} className={isCurrent ? "bg-sky-400/12 font-semibold text-sky-200" : undefined}>
                  <td className="p-2">{a}</td>
                  {!isNot && <td className="p-2">{b}</td>}
                  <td className="p-2">{rowOutput}</td>
                  <td className="w-20 p-2 text-left font-sans text-xs">{isCurrent && "Current"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
