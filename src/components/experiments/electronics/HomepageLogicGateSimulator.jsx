"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTruthTable, logicGates } from "@/lib/electronics/logicGates";
import LogicGateCircuit from "./LogicGateCircuit";

export default function HomepageLogicGateSimulator({ laboratoryHref }) {
  const [gateName, setGateName] = useState("OR");
  const [inputA, setInputA] = useState(1);
  const [inputB, setInputB] = useState(0);
  const isNot = gateName === "NOT";
  const output = logicGates[gateName].evaluate(inputA, inputB);

  function toggleInput(label) {
    const setInput = label === "A" ? setInputA : setInputB;
    setInput((value) => 1 - value);
  }

  return (
    <div className="mx-auto max-w-lg space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <label className="inline-flex items-center gap-2 text-sm font-medium">
          Logic gate
          <select value={gateName} onChange={(event) => setGateName(event.target.value)} className="select select-sm min-h-11 w-24 bg-base-100 focus-visible:outline-2 focus-visible:outline-sky-400">
            {Object.keys(logicGates).map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <output className="font-mono text-sm font-semibold text-sky-200">Y = {output}</output>
      </div>

      <p className="text-sm text-base-content/75">Select an input node in the circuit to toggle its value.</p>
      <LogicGateCircuit gateName={gateName} inputA={inputA} inputB={inputB} output={output} onToggleInput={toggleInput} />

      <table className="w-full table-fixed text-center text-sm">
        <caption className="pb-1 text-left font-medium">{gateName} truth table</caption>
        <thead className="border-b border-base-300 text-base-content/75">
          <tr>
            <th scope="col" className="px-1 py-1">A</th>
            {!isNot && <th scope="col" className="px-1 py-1">B</th>}
            <th scope="col" className="px-1 py-1">Y</th>
            <th scope="col" className="px-1 py-1"><span className="sr-only">Input match</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-base-300 font-mono">
          {getTruthTable(gateName).map(({ a, b, output: rowOutput }) => {
            const current = a === inputA && (isNot || b === inputB);

            return (
              <tr key={`${a}-${b}`} className={current ? "bg-[#1683AE]/20 font-semibold text-sky-200" : undefined}>
                <td className="px-1 py-1">{a}</td>
                {!isNot && <td className="px-1 py-1">{b}</td>}
                <td className="px-1 py-1">{rowOutput}</td>
                <td className="px-1 py-1 font-sans text-xs">{current && "Current"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="border-t border-base-300 pt-2 text-center">
        <Link href={laboratoryHref} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm text-sm font-semibold text-sky-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
          Explore Electronics Laboratory
          <ArrowRight size={16} aria-hidden="true" className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}
