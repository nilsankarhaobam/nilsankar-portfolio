import { laboratories } from "@/lib/laboratories";

const interests = [
  { title: "Electronics & Embedded Systems", lab: laboratories.electronics },
  { title: "Computational Science", lab: laboratories.programming },
  { title: "Applied Mathematics", lab: laboratories.mathematics },
  { title: "Physics & Scientific Modelling", lab: laboratories.physics },
  { title: "Business & Decision Science", lab: laboratories.business },
  { title: "Artificial Intelligence & Data Science", lab: laboratories.aiDataScience },
];

export const metadata = {
  title: "Research & Innovation | Nilsankar's Lab",
  description: "Explore the research vision and areas of interest at Nilsankar's Lab.",
};

export default function ResearchPage() {
  return (
    <>
      <header className="border-b border-base-300 bg-linear-to-b from-[#1683AE]/12 to-base-100 px-6 py-14 text-center md:py-20">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Research &amp; Innovation</h1>
        <p className="mt-4 text-lg font-medium text-sky-300">Curiosity. Investigation. Discovery.</p>
        <p className="mx-auto mt-3 max-w-xl leading-relaxed text-base-content/75">
          Exploring ideas, investigating scientific concepts and transforming knowledge into practical solutions.
        </p>
      </header>

      <div className="mx-auto max-w-7xl space-y-12 px-6 py-12 md:py-16">
        <section aria-labelledby="vision-heading" className="grid gap-3 border-l-2 border-[#1683AE] pl-5 md:grid-cols-[1fr_2fr] md:gap-6">
          <h2 id="vision-heading" className="text-2xl font-semibold">Our Research Vision</h2>
          <p className="max-w-2xl leading-relaxed text-base-content/75">
            Nilsankar&apos;s Lab aims to encourage interdisciplinary research through scientific inquiry, computational modelling, experimentation and technological innovation.
          </p>
        </section>

        <section aria-labelledby="interests-heading">
          <h2 id="interests-heading" className="text-2xl font-semibold">Areas of Interest</h2>
          <ul role="list" className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {interests.map(({ title, lab: { icon: Icon, accent } }) => (
              <li key={title} className="flex items-center gap-4 rounded-xl border border-base-300 bg-base-200 px-5 py-5">
                <Icon size={24} style={{ color: accent }} className="shrink-0" aria-hidden="true" />
                <span className="font-medium">{title}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="publications-heading" className="rounded-2xl border border-base-300 bg-base-200 px-6 py-8 md:px-8">
          <h2 id="publications-heading" className="text-2xl font-semibold">Research Publications &amp; Projects</h2>
          <h3 className="mt-4 text-lg font-medium">The journey begins here.</h3>
          <p className="mt-2 max-w-2xl leading-relaxed text-base-content/75">
            Research articles, technical reports, experimental findings and project documentation will be published here as our work progresses.
          </p>
          <p className="mt-6 text-sm text-base-content/65">An initiative of A1B6 Research and Development.</p>
        </section>
      </div>
    </>
  );
}
