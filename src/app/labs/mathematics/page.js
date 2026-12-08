import LabPage from "@/components/LabPage";
import { laboratories } from "@/lib/laboratories";

const lab = laboratories.mathematics;

export const metadata = {
  title: `${lab.name} | Nilsankar's Lab`,
  description: lab.description,
};

export default function MathematicsPage() {
  return <LabPage lab={lab} />;
}
