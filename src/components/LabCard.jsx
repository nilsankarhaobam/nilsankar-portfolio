import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function LabCard({ lab }) {
  const { name, href, icon: Icon, accent, description } = lab;

  return (
    <article style={{ "--lab-accent": accent }} className="flex h-full flex-col rounded-2xl border border-base-300 bg-base-200 p-6 hover:border-(--lab-accent) focus-within:border-(--lab-accent) motion-safe:transition-colors">
      <div className="mb-5 grid size-12 place-items-center rounded-xl bg-base-300 text-(--lab-accent)">
        <Icon size={24} aria-hidden="true" />
      </div>
      <h2 className="text-xl font-semibold">{name}</h2>
      <p className="mt-2 grow leading-relaxed text-base-content/75">{description}</p>
      <Link href={href} aria-label={`Explore Lab: ${name}`} className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-sm text-sm font-semibold text-(--lab-accent) hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
        Explore Lab
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
