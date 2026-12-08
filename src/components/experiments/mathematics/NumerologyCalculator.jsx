"use client";

import { useState } from "react";
import { ChevronDown, Copy, RotateCcw } from "lucide-react";
import { calculateNumerology, interpretations, localDateString, numerologySystems } from "@/lib/numerology";

const modes = {
  name: { label: "Name / Brand", placeholder: "e.g. Enter a name or brand", type: "text", maxLength: 120, hint: "A–Z letters use the selected system. Digits keep their face values. Spaces and punctuation are ignored, and accented Latin letters such as É are treated as E." },
  email: { label: "Email Address", placeholder: "e.g. name23@example.com", type: "email", maxLength: 254, hint: "This calculator uses only the part before @ by convention. It counts letters and digits and skips punctuation." },
  mobile: { label: "Mobile Number", placeholder: "e.g. (202) 555-0100", type: "tel", maxLength: 40, hint: "Enter the number separately from the optional country code. Every digit entered in the main field counts." },
  birthDate: { label: "Date of Birth", type: "date", hint: "Mulank reduces the day of birth. Bhagyank uses all digits of the complete date in year–month–day order." },
};

const emptyInputs = { name: "", email: "", mobile: "", birthDate: "", countryCode: "", includeCountryCode: false };
const fieldClass = "field-sizing-fixed block min-h-11 w-full min-w-0 rounded-lg border border-[#C5A568]/30 bg-[#0B1220] px-3 py-2 text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C98A] aria-invalid:border-rose-300";
const wheelNumbers = Array.from({ length: 9 }, (_, index) => {
  const radius = 102;
  const radians = (index * 40 - 90) * Math.PI / 180;
  return {
    number: index + 1,
    x: 140 + Math.round(radius * Math.cos(radians)),
    y: 140 + Math.round(radius * Math.sin(radians)),
  };
});
const wheelPoints = wheelNumbers.map(({ x, y }) => `${x},${y}`).join(" ");

function NumberWheel({ root, label }) {
  const selected = root >= 1 && root <= 9;

  return (
    <svg viewBox="0 0 280 280" aria-hidden="true" className="mx-auto block h-auto w-full max-w-72 overflow-visible">
      <g fill="none" stroke="currentColor" className="text-[#C5A568]/25">
        <circle cx="140" cy="140" r="131" strokeDasharray="1 5" />
        <circle cx="140" cy="140" r="121" />
        <circle cx="140" cy="140" r="83" />
        <polygon points={wheelPoints} />
        <path d="M140 9v8m0 246v8M9 140h8m246 0h8" />
        <path d="M140 76l64 64-64 64-64-64z" className="text-[#38BDF8]/35" />
      </g>
      <circle cx="140" cy="140" r="57" fill="#0B1220" stroke="#C5A568" strokeOpacity=".55" />
      <g style={{ transform: `rotate(${selected ? (root - 1) * 40 : 0}deg)`, transformOrigin: "140px 140px", opacity: Number(selected) }} className="motion-safe:transition-[transform,opacity] motion-safe:duration-300">
        <path d="M136 15h8l-4 7z" fill="#E8C98A" />
      </g>
      {wheelNumbers.map(({ number, x, y }) => (
        <g key={number}>
          <circle cx={x} cy={y} r="14" className={number === root ? "fill-[#E8C98A] stroke-[#E8C98A] motion-safe:transition-colors" : "fill-[#111B2B] stroke-[#C5A568]/40 motion-safe:transition-colors"} />
          <text x={x} y={y} textAnchor="middle" dominantBaseline="central" className={number === root ? "fill-[#0B1220] text-xs font-bold" : "fill-[#E8C98A] text-xs font-medium"}>{number}</text>
        </g>
      ))}
      <text x="140" y="136" textAnchor="middle" dominantBaseline="central" className="fill-[#E8C98A] text-[42px] font-semibold">{root ?? "—"}</text>
      <text x="140" y="170" textAnchor="middle" className="fill-[#94A3B8] text-xs tracking-[.15em]">{label}</text>
    </svg>
  );
}

function reductionText({ digits, total }) {
  return `${digits.join(" + ")} = ${total}`;
}

function ResultCard({ result }) {
  const { label, values, compound, sourceLabel, steps, root, masterNumber } = result;
  const interpretation = interpretations[root];

  return (
    <article className="min-w-0 rounded-xl border border-[#C5A568]/25 bg-[#0B1220] p-4 sm:p-5">
      <h3 className="font-semibold text-[#E8C98A]">{label}</h3>
      <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-3 text-sm">
        <div><dt className="text-[#94A3B8]">Compound number</dt><dd className="mt-1 font-mono text-lg text-white">{compound}</dd></div>
        <div><dt className="text-[#94A3B8]">Final root</dt><dd className="mt-1 font-mono text-lg text-[#E8C98A]">{root}</dd></div>
        {masterNumber !== null && (
          <div><dt className="text-[#94A3B8]">Master number</dt><dd className="mt-1 font-mono text-lg text-[#38BDF8]">{masterNumber}</dd></div>
        )}
      </dl>
      <p className="mt-4 text-sm font-medium text-slate-100">Character values</p>
      <ul role="list" className="mt-2 flex flex-wrap gap-1.5">
        {values.map(({ character, value }, index) => (
          <li key={index} className="rounded border border-[#C5A568]/20 bg-[#111B2B] px-2 py-1 font-mono text-xs text-slate-200">{character} = {value}</li>
        ))}
      </ul>
      <div className="mt-4 border-t border-[#C5A568]/20 pt-4 text-sm">
        <p className="font-medium text-slate-100">Calculation breakdown</p>
        <p className="mt-2 font-mono leading-relaxed text-[#94A3B8] wrap-anywhere">
          {sourceLabel === "Sum" ? `Sum: ${values.map(({ value }) => value).join(" + ")} = ${compound}` : `Day of birth: ${compound}`}
        </p>
        {steps.length > 0 ? (
          <ol className="mt-1 list-decimal space-y-1 pl-5 font-mono text-[#94A3B8]">
            {steps.map((step) => <li key={step.total}>{reductionText(step)}</li>)}
          </ol>
        ) : (
          <p className="mt-1 text-[#94A3B8]">Already a single digit.</p>
        )}
      </div>
      {interpretation ? (
        <div className="mt-4 border-t border-[#C5A568]/20 pt-4 text-sm">
          <p className="font-medium text-[#E8C98A]">Traditional interpretation · {interpretation[0]}</p>
          <p className="mt-1 leading-relaxed text-[#94A3B8]">{interpretation[1]} These associations are part of numerology tradition.</p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-[#94A3B8]">This guide has no traditional interpretation for 0.</p>
      )}
    </article>
  );
}

function ReferenceChart({ system }) {
  const { label, groups } = numerologySystems[system];

  return (
    <details className="group rounded-xl border border-[#C5A568]/30 bg-[#111B2B]">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 font-medium text-[#E8C98A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C98A] [&::-webkit-details-marker]:hidden">
        Numerology reference chart
        <ChevronDown size={18} aria-hidden="true" className="shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
      </summary>
      <div className="border-t border-[#C5A568]/20 px-4 pb-5 pt-4">
        <table className="w-full text-left text-sm">
          <caption className="pb-2 text-left font-semibold text-slate-100">{label} letter mapping</caption>
          <thead className="text-[#94A3B8]">
            <tr><th scope="col" className="w-24 py-1">Number</th><th scope="col" className="py-1">Letters</th></tr>
          </thead>
          <tbody className="divide-y divide-[#C5A568]/15 text-slate-200">
            {groups.map((letters, index) => (
              <tr key={index}>
                <th scope="row" className="py-1.5 font-mono font-medium text-[#E8C98A]">{index + 1}</th>
                <td className="py-1.5">{letters ? [...letters].join(", ") : "None assigned"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <dl className="mt-5 space-y-3 border-t border-[#C5A568]/20 pt-4 text-sm">
          <div><dt className="font-semibold text-slate-100">Compound number</dt><dd className="text-[#94A3B8]">The initial total before reduction. For Mulank, the starting number is the day of the month.</dd></div>
          <div><dt className="font-semibold text-slate-100">Root number</dt><dd className="text-[#94A3B8]">The single digit left after repeatedly adding the digits of the starting number.</dd></div>
          <div><dt className="font-semibold text-slate-100">Mulank and Bhagyank</dt><dd className="text-[#94A3B8]">Mulank reduces the birth day. Bhagyank adds every digit in the full birth date and reduces the sum.</dd></div>
          <div><dt className="font-semibold text-slate-100">Pythagorean master numbers</dt><dd className="text-[#94A3B8]">If 11, 22 or 33 occurs before or during reduction in Pythagorean mode, it appears alongside the final root. Chaldean mode uses ordinary reduction.</dd></div>
        </dl>
      </div>
    </details>
  );
}

export default function NumerologyCalculator() {
  const [system, setSystem] = useState("chaldean");
  const [mode, setMode] = useState("name");
  const [inputs, setInputs] = useState(emptyInputs);
  const [maxDate, setMaxDate] = useState("");
  const [copyStatus, setCopyStatus] = useState("");
  const { results, error, errorField } = calculateNumerology({ mode, system, inputs });
  const wheelResult = results?.at(-1);
  const selectedMode = modes[mode];

  function updateInput(key, value) {
    setInputs((previous) => ({ ...previous, [key]: value }));
    setCopyStatus("");
  }

  function selectMode(nextMode) {
    setMode(nextMode);
    if (nextMode === "birthDate") setMaxDate(localDateString());
    setCopyStatus("");
  }

  function reset() {
    setSystem("chaldean");
    setMode("name");
    setInputs(emptyInputs);
    setCopyStatus("");
  }

  async function copyResult() {
    if (!results) return;

    const summary = results.map(({ label, compound, steps, root, masterNumber }) => [
      `${label}: ${root}`,
      `Compound number: ${compound}`,
      ...steps.map(reductionText),
      ...(masterNumber === null ? [] : [`Master number: ${masterNumber}`]),
    ].join("\n")).join("\n\n");

    try {
      await navigator.clipboard.writeText(`${numerologySystems[system].label} · ${selectedMode.label}\n\n${summary}`);
      setCopyStatus("Result copied.");
    } catch {
      setCopyStatus("Clipboard access is unavailable. You can select and copy the result text.");
    }
  }

  return (
    <div className="space-y-5 rounded-2xl border border-[#C5A568]/30 bg-[#0B1220] p-3 text-slate-100 sm:p-6">
      <p className="rounded-lg border-l-2 border-[#C5A568] bg-[#111B2B] px-4 py-3 text-sm leading-relaxed text-slate-200">
        Numerology is a traditional belief system, not a scientifically validated method of predicting personality, compatibility or future events. This calculator is provided for educational and entertainment purposes.
      </p>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="min-w-0 space-y-5">
          <section aria-labelledby="numerology-controls" className="rounded-xl border border-[#C5A568]/30 bg-[#111B2B] p-4 sm:p-6">
            <h2 id="numerology-controls" className="text-xl font-semibold text-[#E8C98A]">Calculator</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block min-w-0 space-y-2 text-sm font-medium">
                <span>Numerology system</span>
                <select value={system} onChange={(event) => { setSystem(event.target.value); setCopyStatus(""); }} className={fieldClass}>
                  {Object.entries(numerologySystems).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </label>
              <label className="block min-w-0 space-y-2 text-sm font-medium">
                <span>Calculation mode</span>
                <select value={mode} onChange={(event) => selectMode(event.target.value)} className={fieldClass}>
                  {Object.entries(modes).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
                </select>
              </label>
            </div>

            <div className="mt-5">
              <label htmlFor="numerology-value" className="mb-2 block text-sm font-medium">{selectedMode.label}</label>
              <input key={mode} id="numerology-value" type={selectedMode.type} placeholder={selectedMode.placeholder} maxLength={selectedMode.maxLength} autoComplete="off" value={inputs[mode]} onChange={(event) => updateInput(mode, event.target.value)} onFocus={mode === "birthDate" ? () => setMaxDate(localDateString()) : undefined} min={mode === "birthDate" ? "0001-01-01" : undefined} max={mode === "birthDate" ? maxDate || undefined : undefined} aria-describedby={errorField ? "numerology-hint" : "numerology-hint numerology-error"} aria-invalid={Boolean(error && !errorField)} className={fieldClass} />
              <p id="numerology-hint" className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{selectedMode.hint}</p>
            </div>

            {mode === "mobile" && (
              <div className="mt-4 space-y-2">
                <label className="block space-y-2 text-sm font-medium">
                  <span>Country code (optional)</span>
                  <input type="tel" autoComplete="off" placeholder="e.g. +91" maxLength={4} value={inputs.countryCode} onChange={(event) => updateInput("countryCode", event.target.value)} aria-describedby={errorField ? "numerology-error" : undefined} aria-invalid={errorField === "countryCode"} className={fieldClass} />
                </label>
                <label className="flex min-h-11 items-center gap-2 text-sm">
                  <input type="checkbox" checked={inputs.includeCountryCode} onChange={(event) => updateInput("includeCountryCode", event.target.checked)} className="size-4 accent-[#E8C98A]" />
                  Include the country code
                </label>
              </div>
            )}

            <p id="numerology-error" aria-live="polite" className="mt-2 text-sm text-rose-300">{error}</p>

            <div className="mt-4 flex flex-wrap gap-3">
              <button type="button" onClick={reset} className="btn min-h-11 border-[#C5A568]/40 bg-transparent text-[#E8C98A] hover:bg-[#C5A568]/10 focus-visible:outline-2 focus-visible:outline-offset-2">
                <RotateCcw size={16} aria-hidden="true" /> Reset
              </button>
              <button type="button" onClick={copyResult} disabled={!results} className="btn min-h-11 border-[#C5A568] bg-[#E8C98A] text-[#0B1220] hover:bg-[#C5A568] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:border-[#C5A568]/20 disabled:bg-[#0B1220] disabled:text-[#94A3B8]">
                <Copy size={16} aria-hidden="true" /> Copy Result
              </button>
            </div>
            <p role="status" className="mt-2 text-sm text-[#94A3B8]">{copyStatus}</p>
          </section>
        </div>

        <section aria-labelledby="numerology-results" className="min-w-0 space-y-4 rounded-xl border border-[#C5A568]/30 bg-[#111B2B] p-4 sm:p-6">
          <div className="text-center">
            <h2 id="numerology-results" className="text-xl font-semibold text-[#E8C98A]">Numerology results</h2>
            <div className="relative mx-auto mt-3 w-full max-w-72">
              <div aria-hidden="true" className="pointer-events-none absolute inset-[22%] rounded-full bg-[#C5A568]/15 blur-3xl" />
              <div className="relative"><NumberWheel root={wheelResult?.root} label={mode === "birthDate" ? "DESTINY" : "ROOT"} /></div>
            </div>
            <p role="status" className="mt-1 text-sm text-[#94A3B8]">
              {results ? results.map(({ label, root }) => `${label}: ${root}`).join(" · ") : "Enter a valid value to see your results."}
            </p>
          </div>
          {results?.map((result) => <ResultCard key={result.label} result={result} />)}
        </section>
      </div>

      <ReferenceChart system={system} />
    </div>
  );
}
