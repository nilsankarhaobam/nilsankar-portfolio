import ExperimentLayout from "@/components/experiments/ExperimentLayout";
import NumerologyCalculator from "@/components/experiments/mathematics/NumerologyCalculator";
import { experiments } from "@/lib/experiments";

const tool = experiments.find(({ id }) => id === "MAT-001");

export const metadata = {
  title: `${tool.title} | Nilsankar's Lab`,
  description: tool.description,
};

export default function NumerologyPage() {
  return (
    <ExperimentLayout experiment={tool}>
      <NumerologyCalculator />
    </ExperimentLayout>
  );
}
