import { PeopleSection, type PeopleContent } from "@/components/home/PeopleSection";
import { getRailForProducts } from "@/lib/catalog";
import content from "@/data/content.json";
import people from "@/data/home/people.json";

export async function HomePeople() {
  const [item] = await getRailForProducts([content.testimonial.product]);
  const { quote, name, role } = content.testimonial;
  return <PeopleSection content={people as PeopleContent} quote={quote} name={name} role={role} item={item ?? null} />;
}
