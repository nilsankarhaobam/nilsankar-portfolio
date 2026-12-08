export const metadata = {
  title: "About | Nilsankar's Lab",
  description: "Learn about the mission and learning philosophy behind Nilsankar's Lab.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <header className="border-b border-base-300 pb-8">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">About Nilsankar&apos;s Lab</h1>
        <p className="mt-4 text-lg font-medium text-base-content/80">Explore. Experiment. Discover.</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-base-content/75">
          Nilsankar&apos;s Lab is an interactive learning platform organized into six laboratories, from electronics and programming to business and data science.
        </p>
      </header>

      <section aria-labelledby="mission-heading" className="mt-8">
        <h2 id="mission-heading" className="text-2xl font-semibold">Our mission</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-base-content/75">
          We aim to make science, technology, mathematics and business more accessible through interactive experiments, simulations and practical learning.
        </p>
      </section>

      <section aria-labelledby="philosophy-heading" className="mt-8">
        <h2 id="philosophy-heading" className="text-2xl font-semibold">Our learning philosophy</h2>
        <p className="mt-3 font-medium">Beyond Theory. Learn by Doing.</p>
        <p className="mt-2 max-w-2xl leading-relaxed text-base-content/75">
          Put ideas into practice by making predictions, trying different inputs and observing what changes.
        </p>
      </section>

      <p className="mt-8 border-t border-base-300 pt-6 text-sm text-base-content/75">
        An initiative of A1B6 Research and Development.
      </p>
    </div>
  );
}
