import LabPage from "@/components/LabPage";
import { laboratories } from "@/lib/laboratories";

const lab = laboratories.physics;

export const metadata = {
  title: `${lab.name} | Nilsankar's Lab`,
  description: lab.description,
};

export default function PhysicsPage() {
  return <LabPage lab={lab} />;
}
