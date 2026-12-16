import type { Metadata } from "next";
import { getBlogs } from "@/lib/api";
import BlogIndexView from "./BlogIndexView";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artículos de Omar Morales (McDrac) sobre desarrollo de apps, sistemas web y automatización para negocios.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = (await getBlogs()).filter((p) => p?.slug && p.published !== false);
  return <BlogIndexView posts={posts} />;
}
