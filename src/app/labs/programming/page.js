import LabPage from "@/components/LabPage";
import { laboratories } from "@/lib/laboratories";

const lab = laboratories.programming;

export const metadata = {
  title: `${lab.name} | Nilsankar's Lab`,
  description: lab.description,
};

export default function ProgrammingPage() {
  return <LabPage lab={lab} />;
}
