import LabCard from "./LabCard";

export default function LabSection({ laboratories }) {
  return (
    <section aria-labelledby="laboratories-heading" className="mx-auto max-w-7xl px-6 py-12 md:py-16">
      <header className="mb-8 max-w-2xl md:mb-10">
        <h1 id="laboratories-heading" className="text-4xl font-bold tracking-tight md:text-5xl">Laboratories</h1>
        <p className="mt-4 leading-relaxed text-base-content/75 md:text-lg">
          Choose a discipline to explore. Each lab is a space for interactive experiments, simulations and practical learning.
        </p>
      </header>

      <ul role="list" className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {laboratories.map((lab) => (
          <li key={lab.href}>
            <LabCard lab={lab} />
          </li>
        ))}
      </ul>
    </section>
  );
}
