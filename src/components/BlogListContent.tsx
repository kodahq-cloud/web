"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LuArrowRight, LuCalendar, LuFileText, LuSearch, LuTag, LuUser } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";
import { Badge, Button, Card, Input } from "@/components/ui";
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
    <main className="flex-1 bg-linear-to-b from-blue-50/40 via-white to-white py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <Badge
            variant="blue"
            className="gap-1.5 border border-blue-200 px-3 py-1 text-xs ring-0"
          >
            <LuFileText className="h-3.5 w-3.5" />
            {isId ? "Blog & Catatan Engineering" : "Engineering Blog & Updates"}
          </Badge>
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
            <LuSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isId ? "Cari artikel, tag, atau penulis..." : "Search articles, tags, or authors..."}
              className="pl-10 pr-4"
            />
          </div>

          {tags.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button
                variant={selectedTag === "" ? "primary" : "outline"}
                size="sm"
                onClick={() => setSelectedTag("")}
                className={
                  selectedTag === ""
                    ? "gap-1 rounded-full px-3.5 font-semibold shadow-xs"
                    : "gap-1 rounded-full px-3.5 font-semibold text-slate-600 hover:border-blue-200 hover:bg-white hover:text-primary"
                }
              >
                {isId ? "Semua" : "All"}
              </Button>
              {tags.map((item) => (
                <Button
                  key={item.tag}
                  variant={selectedTag === item.tag ? "primary" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTag(selectedTag === item.tag ? "" : item.tag)}
                  className={
                    selectedTag === item.tag
                      ? "gap-1 rounded-full px-3.5 font-semibold shadow-xs"
                      : "gap-1 rounded-full px-3.5 font-semibold text-slate-600 hover:border-blue-200 hover:bg-white hover:text-primary"
                  }
                >
                  <LuTag className="h-3 w-3" />
                  {item.tag}
                  <span className="opacity-70">({item.count})</span>
                </Button>
              ))}
            </div>
          )}
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <Card padded={false} className="mt-12 border-dashed border-slate-200 py-16 text-center shadow-none">
            <LuFileText className="mx-auto h-10 w-10 text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-slate-700">
              {isId ? "Belum ada artikel yang cocok" : "No blog posts found"}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {isId ? "Coba kata kunci atau tag lain." : "Try another search query or tag filter."}
            </p>
          </Card>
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
                  <div className="flex h-48 w-full items-center justify-center border-b border-slate-100 bg-linear-to-br from-blue-50 to-slate-50 text-blue-300">
                    <LuFileText className="h-10 w-10" />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  {post.tags && post.tags.length > 0 && (
                    <div className="mb-2.5 flex flex-wrap gap-1.5">
                      {post.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="blue" className="ring-0">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  <h2 className="line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-primary">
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
                        <LuUser className="h-3.5 w-3.5 text-slate-400" />
                        {post.author_name}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <LuCalendar className="h-3.5 w-3.5 text-slate-400" />
                        {formatReleaseDateLocalized(post.published_at || post.created_at, locale)}
                      </span>
                    </div>
                    <LuArrowRight className="h-4 w-4 text-primary transition group-hover:translate-x-0.5" />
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
