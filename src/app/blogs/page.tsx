import type { Metadata } from "next";
import { BlogsView } from "@/components/pages/BlogsView";
import { getBlogCategories, getBlogPosts } from "@/lib/catalog";
import { brand } from "@/theme/tokens";

export const metadata: Metadata = { title: "Journal", description: `Stories on chakras, craft and rituals from ${brand.name}.`, alternates: { canonical: "/blogs" } };

/** KSHM /blogs: header, category tabs, featured first post, 3-col grid, First/Prev/"n of N"/Next/Last pagination. */
export default async function BlogsPage() {
  const [categories, posts] = await Promise.all([getBlogCategories(), getBlogPosts()]);
  return <BlogsView posts={posts} categories={categories} />;
}
