import { CategoryTiles, type CategoriesContent } from "@/components/CategoryTiles";
import { getCollections } from "@/lib/catalog";
import content from "@/data/home/categories.json";

export async function HomeCategories() {
  return <CategoryTiles content={content as CategoriesContent} collections={await getCollections()} />;
}
