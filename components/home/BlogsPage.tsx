import { getPublishedBlogs } from "@/actions/blog";
import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";

export default async function BlogsPage() {
  const result = await getPublishedBlogs();
  const blogs = result.data ?? [];

  return (
    <div className="w-full bg-slate-50/50 dark:bg-zinc-950/20 py-12 sm:py-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col gap-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 dark:text-white mb-6">
            Our{" "}
            <span className="text-primary">
              Blog
            </span>
          </h1>
          <p className="text-gray-600 dark:text-zinc-400 text-lg leading-relaxed mb-8">
            Latest news, updates, and insights about JCB replacement parts,
            industry trends, and maintenance tips
          </p>
          <div className="h-1 w-20 bg-primary rounded-full" />
        </div>

        {blogs.length === 0 ? (
          <div className="py-20 text-center text-gray-400">
            <p className="text-lg">No blog posts yet</p>
            <p className="text-sm">Check back soon for new content</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="group bg-white dark:bg-zinc-900/60 rounded-2xl border border-gray-100 dark:border-zinc-800/80 shadow-sm hover:shadow-md hover:border-primary/40 dark:hover:border-primary/40 transition-all duration-300 flex flex-col overflow-hidden"
              >
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="relative aspect-[16/9] overflow-hidden block"
                >
                  {blog.image?.url ? (
                    <Image
                      src={blog.image.url}
                      alt={blog.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-primary/10 to-amber-50/50 dark:from-zinc-800 dark:to-zinc-900">
                      <span className="text-5xl opacity-40">📝</span>
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-4 text-xs text-gray-400 uppercase tracking-wide">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="size-3" />
                      {new Date(blog.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3" />
                      5 min read
                    </span>
                  </div>

                  <h2 className="mt-3 text-lg font-bold text-gray-900 dark:text-white leading-snug group-hover:text-primary transition-colors">
                    <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                  </h2>

                  {blog.excerpt && (
                    <p className="mt-2 text-sm text-gray-500 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  )}

                  <div className="mt-auto pt-5">
                    <Link
                      href={`/blogs/${blog.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group/link"
                    >
                      Read More
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
