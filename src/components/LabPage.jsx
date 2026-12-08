import Link from "next/link";
import { ArrowLeft, FlaskConical } from "lucide-react";
import ExperimentCard from "@/components/experiments/ExperimentCard";
import { experiments } from "@/lib/experiments";
import { laboratories } from "@/lib/laboratories";

export default function LabPage({ lab, children }) {
  const { name, icon: Icon, accent, description } = lab;
  const labEntries = experiments.filter(({ laboratoryId }) => laboratories[laboratoryId].href === lab.href);
  const labExperiments = labEntries.filter(({ exploratory }) => !exploratory);
  const exploratoryTools = labEntries.filter(({ exploratory }) => exploratory);

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
      <Link href="/labs" className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-base-content/75 hover:text-base-content hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to Laboratories
      </Link>

      <header className="mt-6 border-b border-base-300 pb-8">
        <div style={{ color: accent }} className="mb-5 grid size-14 place-items-center rounded-xl bg-base-200">
          <Icon size={28} aria-hidden="true" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{name}</h1>
        <p className="mt-4 leading-relaxed text-base-content/75 md:text-lg">{description}</p>
      </header>

      <section aria-labelledby="experiments-heading" className="mt-8">
        <h2 id="experiments-heading" className="mb-4 text-2xl font-semibold">Experiments and Simulations</h2>
        {children ?? (labExperiments.length > 0 ? (
          <ul role="list" className="grid gap-5 md:grid-cols-2">
            {labExperiments.map((experiment) => (
              <li key={experiment.id}>
                <ExperimentCard experiment={experiment} heading="h3" />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl border border-dashed border-base-content/25 bg-base-200 px-6 py-10 text-center">
            <FlaskConical size={28} style={{ color: accent }} className="mx-auto mb-3" aria-hidden="true" />
            <p className="text-base-content/75">Experiments and simulations are currently under development.</p>
          </div>
        ))}
      </section>

      {exploratoryTools.length > 0 && (
        <section aria-labelledby="exploratory-heading" className="mt-8">
          <h2 id="exploratory-heading" className="mb-2 text-2xl font-semibold">Exploratory Tools</h2>
          <p className="mb-4 text-base-content/75">Explore traditional beliefs and their calculation conventions for education and entertainment.</p>
          <ul role="list" className="grid gap-5 md:grid-cols-2">
            {exploratoryTools.map((tool) => (
              <li key={tool.id}>
                <ExperimentCard experiment={tool} heading="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
