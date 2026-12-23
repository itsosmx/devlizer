import { getBlogPost } from "@/services/data";
import { MarkdownRenderer } from "@/components/blocks/markdown-renderer";
import { notFound } from "next/navigation";
import Image from "next/image";
import { format } from "date-fns";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StructuredData } from "@/components/seo/AnalyticsScripts";
import { generateArticleMetadata, generatePageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { articleNode, getPostModifiedDate, pageStructuredData } from "@/lib/structured-data";

export async function generateMetadata({ params }: { params: Promise<{ pageId: string; slug: string }> }) {
  const { pageId, slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return generatePageMetadata({
      title: "Post Not Found",
      description: "The requested blog post could not be found.",
      noIndex: true,
    });
  }

  return generateArticleMetadata({
    title: post.title,
    description: post.excerpt || post.title,
    url: `/blog/${post.page?.slug || pageId}/${post.slug}`,
    image: post.thumbnail?.url,
    publishedTime: post.publishedAt,
    modifiedTime: getPostModifiedDate(post),
    category: post.page?.title,
    englishOnly: true,
  });
}

export default async function BlogPostPage({ params }: { params: Promise<{ pageId: string; slug: string }> }) {
  const { pageId, slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const categoryPath = `/blog/${post.page?.slug || pageId}`;
  const path = `${categoryPath}/${post.slug}`;
  const data = await pageStructuredData(
    {
      name: post.title,
      description: post.excerpt,
      path,
      locale: "en",
      parents: [
        { name: "Blog", path: "/blog" },
        { name: post.page?.title || "Blog", path: categoryPath },
      ],
    },
    articleNode(post, path),
  );

  // Posts are English only, so keep them left-to-right on the Arabic site too.
  return (
    <article lang="en" dir="ltr" className="container mx-auto py-12 px-4 sm:px-0 lg:px-0 max-w-7xl">
      <StructuredData data={data} />
      <div className="mb-8">
        <Button size={"sm"} variant="ghost" asChild className="mb-4">
          <Link href={`/blog/${pageId}`}>
            <ArrowLeft />
            Back to {post.page?.title || "Blog"}
          </Link>
        </Button>

        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-4 text-foreground">{post.title}</h1>

        {post.publishedAt && (
          <p className="text-muted-foreground text-sm mb-6">
            By{" "}
            <Link href="/about" className="hover:text-primary transition-colors">
              {site.name}
            </Link>
            , published on <time dateTime={post.publishedAt}>{format(new Date(post.publishedAt), "MMMM d, yyyy")}</time>
          </p>
        )}

        {post.thumbnail?.url && (
          <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-10 shadow-md">
            <Image src={post.thumbnail.url} alt={post.title} fill className="object-cover" priority />
          </div>
        )}
      </div>

      <div>
        <MarkdownRenderer content={post.content} />
      </div>
    </article>
  );
}
