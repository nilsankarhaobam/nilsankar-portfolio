import LabPage from "@/components/LabPage";
import { laboratories } from "@/lib/laboratories";

const lab = laboratories.business;

export const metadata = {
  title: `${lab.name} | Nilsankar's Lab`,
  description: lab.description,
};

export default function BusinessPage() {
  return <LabPage lab={lab} />;
}
