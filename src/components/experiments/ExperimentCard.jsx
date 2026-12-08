import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { laboratories } from "@/lib/laboratories";

export default function ExperimentCard({ experiment, heading: Heading = "h2" }) {
  const { title, description, laboratoryId, category, href, difficulty, accent, exploratory } = experiment;
  const lab = laboratories[laboratoryId];
  const Icon = lab.icon;
  const action = exploratory ? "Open Tool" : "Launch Experiment";

  return (
    <article style={{ "--experiment-accent": accent }} className="flex h-full flex-col rounded-2xl border border-base-300 bg-base-200 p-5 hover:border-(--experiment-accent) focus-within:border-(--experiment-accent) motion-safe:transition-colors sm:p-6">
      <p className="flex items-center gap-2 text-sm font-medium text-(--experiment-accent)">
        <Icon size={18} className="shrink-0" aria-hidden="true" />
        {lab.name} · {category}
      </p>
      <Heading className="mt-3 text-xl font-semibold">{title}</Heading>
      <p className="mt-2 grow leading-relaxed text-base-content/75">{description}</p>
      <p className="mt-4 text-sm text-base-content/75">{difficulty}</p>
      <Link href={href} aria-label={`${action}: ${title}`} className="mt-2 inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-sm font-semibold text-(--experiment-accent) hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
        {action}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
