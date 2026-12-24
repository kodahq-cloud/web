"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, FileText, Search, Tag, User } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { formatReleaseDateLocalized } from "@/lib/i18n";
import { resolveBlogMediaUrl, type BlogPost, type BlogTagCount } from "@/lib/blog";

interface BlogListContentProps {
  posts: BlogPost[];
  tags: BlogTagCount[];
  initialTag?: string;
}

export function BlogListContent({ posts, tags, initialTag = "" }: BlogListContentProps) {
  const { locale } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const isId = locale === "id";

  const [search, setSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState(initialTag);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      if (selectedTag && !(post.tags || []).includes(selectedTag)) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.author_name.toLowerCase().includes(q) ||
        (post.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, search, selectedTag]);

  return (
    <main className="flex-1 bg-gradient-to-b from-blue-50/40 via-white to-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <FileText className="h-3.5 w-3.5" />
            {isId ? "Blog & Catatan Engineering" : "Engineering Blog & Updates"}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {isId ? "Blog Koda" : "Koda Blog"}
          </h1>
          <p className="mt-3 text-base text-slate-600">
            {isId
              ? "Artikel harian, panduan API & database, serta cerita di balik pengembangan Koda."
              : "Daily articles, API & database guides, and engineering stories from the Koda team."}
          </p>
        </div>

        {/* Search & Tag Filter */}
        <div className="mt-10 flex flex-col gap-4">
          <div className="relative mx-auto w-full max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isId ? "Cari artikel, tag, atau penulis..." : "Search articles, tags, or authors..."}
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 shadow-xs transition focus:border-blue-500 focus:outline-none"
            />
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedTag("")}
                className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedTag === ""
                    ? "bg-blue-600 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-600"
                }`}
              >
                {isId ? "Semua" : "All"}
              </button>
              {tags.map((item) => (
                <button
                  key={item.tag}
                  type="button"
                  onClick={() => setSelectedTag(selectedTag === item.tag ? "" : item.tag)}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedTag === item.tag
                      ? "bg-blue-600 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-600"
                  }`}
                >
                  <Tag className="h-3 w-3" />
                  {item.tag}
                  <span className="opacity-70">({item.count})</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center">
            <FileText className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-slate-700">
              {isId ? "Belum ada artikel yang cocok" : "No blog posts found"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {isId ? "Coba kata kunci atau tag lain." : "Try another search query or tag filter."}
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                href={`${prefix}/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                {post.cover_image_url ? (
                  <div className="h-48 w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                    <img
                      src={resolveBlogMediaUrl(post.cover_image_url)}
                      alt={post.title}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex h-48 w-full items-center justify-center border-b border-slate-100 bg-gradient-to-br from-blue-50 to-slate-50 text-blue-300">
                    <FileText className="h-10 w-10" />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  {post.tags && post.tags.length > 0 && (
                    <div className="mb-2.5 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <h2 className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-blue-600">
                    {post.title}
                  </h2>

                  {post.excerpt && (
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                      {post.excerpt}
                    </p>
                  )}

                  <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100 text-xs text-slate-500">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1 font-medium text-slate-700">
                        <User className="h-3.5 w-3.5 text-slate-400" />
                        {post.author_name}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        {formatReleaseDateLocalized(post.published_at || post.created_at, locale)}
                      </span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-600 transition group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
