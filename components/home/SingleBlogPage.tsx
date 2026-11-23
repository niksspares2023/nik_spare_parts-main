import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export default function SingleBlogPage({
  blog,
}: {
  blog: {
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    content: string;
    published: boolean;
    image: { url: string; name: string } | null;
    createdAt: Date;
  } | null;
}) {
  if (!blog) {
    return (
      <div className="w-full px-4 py-10">
        <div className="mx-auto max-w-7xl py-16 text-center">
          <FileText className="mx-auto size-16 text-muted-foreground/30" />
          <p className="mt-4 text-lg font-medium">Blog post not found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            This post doesn&apos;t exist or has been removed.
          </p>
          <Link
            href="/blogs"
            className="mt-4 inline-block text-sm text-primary hover:underline"
          >
            Browse all blogs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="w-full px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" />
            Back to Blogs
          </Link>
        </div>

        {blog.image?.url && (
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-xl bg-muted">
            <Image
              src={blog.image.url}
              alt={blog.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        )}

        <time className="text-sm text-muted-foreground">
          {new Date(blog.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>

        <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
          {blog.title}
        </h1>

        {blog.excerpt && (
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {blog.excerpt}
          </p>
        )}

        <hr className="my-8 border-t" />

        <div
          className="prose prose-lg dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: blog.content }}
        />
      </div>
    </article>
  );
}
