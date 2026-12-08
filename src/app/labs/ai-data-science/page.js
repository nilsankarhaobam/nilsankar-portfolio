import LabPage from "@/components/LabPage";
import { laboratories } from "@/lib/laboratories";

const lab = laboratories.aiDataScience;

export const metadata = {
  title: `${lab.name} | Nilsankar's Lab`,
  description: lab.description,
};

export default function AiDataSciencePage() {
  return <LabPage lab={lab} />;
}
