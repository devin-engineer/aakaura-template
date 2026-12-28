import { UgcGrid } from "@/components/UgcGrid";
import { getRail } from "@/lib/catalog";

export async function HomeMovement() {
  const loved = await getRail("loved");
  return <UgcGrid items={loved} />;
}
