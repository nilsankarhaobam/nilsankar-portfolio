import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { laboratories } from "@/lib/laboratories";

export default function ExperimentLayout({ experiment, objective, children }) {
  const { title, description, laboratoryId, category, id, difficulty, accent, exploratory } = experiment;
  const lab = laboratories[laboratoryId];

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 md:py-14">
      <Link href={lab.href} className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-base-content/75 hover:text-base-content hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to {lab.name} Laboratory
      </Link>

      <header className="mb-8 mt-4 border-b border-base-300 pb-8">
        <p style={{ color: accent }} className="text-sm font-semibold">{category}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-5xl">{title}</h1>
        {exploratory && <p className="mt-3 text-lg text-base-content/75">{description}</p>}
        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="text-base-content/75">{exploratory ? "Tool ID" : "Experiment ID"}</dt>
            <dd className="font-mono font-medium">{id}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-base-content/75">Difficulty</dt>
            <dd className="font-medium">{difficulty}</dd>
          </div>
        </dl>
        {objective && (
          <>
            <h2 className="mt-6 text-lg font-semibold">Objective</h2>
            <p className="mt-1 max-w-2xl leading-relaxed text-base-content/75">{objective}</p>
          </>
        )}
      </header>

      {children}
    </div>
  );
}
