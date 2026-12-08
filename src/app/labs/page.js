import LabSection from "@/components/LabSection";
import { laboratories } from "@/lib/laboratories";

export const metadata = {
  title: "Laboratories | Nilsankar's Lab",
  description: "Explore the six disciplines at Nilsankar's Lab.",
};

export default function LaboratoriesPage() {
  return <LabSection laboratories={Object.values(laboratories)} />;
}
