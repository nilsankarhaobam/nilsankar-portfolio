import ExperimentLayout from "@/components/experiments/ExperimentLayout";
import LogicGateSimulator from "@/components/experiments/electronics/LogicGateSimulator";
import { experiments } from "@/lib/experiments";

const experiment = experiments.find(({ id }) => id === "ELE-001");

export const metadata = {
  title: `${experiment.title} | Nilsankar's Lab`,
  description: experiment.description,
};

export default function LogicGatesPage() {
  return (
    <ExperimentLayout experiment={experiment} objective="Predict how a logic gate responds to binary inputs, then verify your prediction using the circuit and truth table.">
      <LogicGateSimulator />

      <section aria-labelledby="instructions-heading" className="mt-8 max-w-3xl">
        <h2 id="instructions-heading" className="text-xl font-semibold">How to run the experiment</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-base-content/75">
          <li>Select a gate and use its Boolean expression to predict the output.</li>
          <li>Set the inputs to 0 or 1 and compare your prediction with the LED and highlighted truth table row.</li>
          <li>Try every input combination, then switch gates to see how the same inputs produce different outputs.</li>
        </ol>
      </section>
    </ExperimentLayout>
  );
}
