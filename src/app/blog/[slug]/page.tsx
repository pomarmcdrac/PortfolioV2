import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogBySlug } from "@/lib/api";
import JsonLd from "@/components/seo/JsonLd";
import { OWNER_NAME, SITE_URL } from "@/lib/site";
import BlogPostView from "./BlogPostView";

export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

function plain(markdown: string, max = 160) {
  const text = (markdown || "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: "Artículo no encontrado" };

  const title = post.titleEs || post.title;
  const description = post.excerptEs || post.excerpt || plain(post.contentEs || post.content);
  const images = post.imageUrl ? [{ url: post.imageUrl }] : [{ url: "/og.png", width: 1200, height: 630 }];

  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${slug}`,
      publishedTime: post.date || undefined,
      authors: [OWNER_NAME],
      tags: post.tags,
      images,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post || post.published === false) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.titleEs || post.title,
    description: post.excerptEs || post.excerpt || plain(post.contentEs || post.content),
    image: post.imageUrl || `${SITE_URL}/og.png`,
    datePublished: post.date || undefined,
    inLanguage: "es-MX",
    keywords: (post.tags || []).join(", ") || undefined,
    mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
    author: { "@id": `${SITE_URL}/#omar` },
    publisher: { "@id": `${SITE_URL}/#business` },
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <BlogPostView post={post} slug={slug} />
    </>
  );
}
