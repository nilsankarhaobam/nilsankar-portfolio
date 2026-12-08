import ExperimentCard from "@/components/experiments/ExperimentCard";
import { experiments } from "@/lib/experiments";

export const metadata = {
  title: "Experiments & Simulations | Nilsankar's Lab",
  description: "Explore the interactive experiments and simulations available at Nilsankar's Lab.",
};

export default function ExperimentsPage() {
  const exploratoryTools = experiments.filter(({ exploratory }) => exploratory);

  return (
    <section aria-labelledby="experiments-heading" className="mx-auto max-w-7xl px-6 py-12 md:py-16">
      <header className="mb-8 max-w-2xl md:mb-10">
        <h1 id="experiments-heading" className="text-4xl font-bold tracking-tight md:text-5xl">Experiments &amp; Simulations</h1>
        <p className="mt-4 leading-relaxed text-base-content/75 md:text-lg">
          Choose an experiment, change its inputs and observe the results as you work through the underlying concepts.
        </p>
      </header>

      <ul role="list" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {experiments.filter(({ exploratory }) => !exploratory).map((experiment) => (
          <li key={experiment.id}>
            <ExperimentCard experiment={experiment} />
          </li>
        ))}
      </ul>

      {exploratoryTools.length > 0 && (
        <section aria-labelledby="exploratory-heading" className="mt-10 border-t border-base-300 pt-8">
          <h2 id="exploratory-heading" className="text-2xl font-semibold">Exploratory Tools</h2>
          <p className="mb-4 mt-2 text-base-content/75">Explore traditional beliefs and their calculation conventions for education and entertainment.</p>
          <ul role="list" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {exploratoryTools.map((tool) => (
              <li key={tool.id}>
                <ExperimentCard experiment={tool} heading="h3" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </section>
  );
}
