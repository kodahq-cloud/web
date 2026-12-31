"use client";

import Link from "next/link";
import { LuArrowLeft, LuCalendar, LuTag, LuUser } from "react-icons/lu";
import { useLanguage } from "@/components/LanguageProvider";
import { formatReleaseDateLocalized } from "@/lib/i18n";
import { resolveBlogMediaUrl, type BlogPost } from "@/lib/blog";

type TableAlign = "left" | "center" | "right";

function splitMarkdownTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|") && !trimmed.endsWith("\\|")) trimmed = trimmed.slice(0, -1);

  const cells: string[] = [];
  let current = "";
  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === "\\" && trimmed[i + 1] === "|") {
      current += "|";
      i++;
    } else if (ch === "|") {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function parseTableAlignments(separatorLine: string): TableAlign[] | null {
  if (!separatorLine.includes("|")) return null;
  const cells = splitMarkdownTableRow(separatorLine);
  if (cells.length === 0) return null;
  const aligns: TableAlign[] = [];
  for (const cell of cells) {
    const cleaned = cell.replace(/\s+/g, "");
    if (!/^:?-{1,}:?$/.test(cleaned)) return null;
    if (cleaned.startsWith(":") && cleaned.endsWith(":")) {
      aligns.push("center");
    } else if (cleaned.endsWith(":")) {
      aligns.push("right");
    } else {
      aligns.push("left");
    }
  }
  return aligns;
}

function renderBlogMarkdown(markdown: string): string {
  const escapeHtml = (str: string) =>
    str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const lines = markdown.split("\n");
  const out: string[] = [];
  let inCodeBlock = false;
  let codeLines: string[] = [];

  const formatInline = (text: string) => {
    let html = escapeHtml(text);
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, src) => {
      const resolved = resolveBlogMediaUrl(src.trim());
      return `<figure class="my-6"><img src="${escapeHtml(resolved)}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" class="mx-auto max-h-[520px] w-full rounded-2xl border border-slate-200 bg-slate-50 object-contain shadow-xs" />${
        alt ? `<figcaption class="mt-2 text-center text-xs text-slate-500">${escapeHtml(alt)}</figcaption>` : ""
      }</figure>`;
    });
    html = html.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer" class="font-medium text-primary underline decoration-blue-300 underline-offset-2 hover:text-blue-700">$1</a>',
    );
    html = html.replace(
      /`([^`]+)`/g,
      '<code class="rounded-sm bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">$1</code>',
    );
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return html;
  };

  const alignClass = (align: TableAlign) => {
    if (align === "center") return "text-center";
    if (align === "right") return "text-right";
    return "text-left";
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        out.push(
          `<pre class="my-5 overflow-x-auto rounded-2xl bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100 shadow-xs"><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`,
        );
        codeLines = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeLines.push(line);
      continue;
    }

    const trimmed = line.trim();
    const nextLine = lines[i + 1];
    const alignments =
      trimmed.includes("|") && nextLine !== undefined ? parseTableAlignments(nextLine) : null;

    if (alignments) {
      const headers = splitMarkdownTableRow(trimmed);
      const colCount = Math.max(headers.length, alignments.length);
      const bodyRows: string[][] = [];
      i += 1; // skip separator line
      while (i + 1 < lines.length) {
        const candidate = lines[i + 1].trim();
        if (!candidate || !candidate.includes("|")) break;
        bodyRows.push(splitMarkdownTableRow(candidate));
        i += 1;
      }

      const thead = `<thead class="bg-slate-50"><tr>${Array.from({ length: colCount }, (_, colIdx) => {
        const align = alignments[colIdx] || "left";
        return `<th class="border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900 ${alignClass(align)}">${formatInline(headers[colIdx] ?? "")}</th>`;
      }).join("")}</tr></thead>`;

      const tbody =
        bodyRows.length > 0
          ? `<tbody class="divide-y divide-slate-200 bg-white">${bodyRows
              .map(
                (row) =>
                  `<tr class="hover:bg-slate-50/70">${Array.from({ length: colCount }, (_, colIdx) => {
                    const align = alignments[colIdx] || "left";
                    return `<td class="px-4 py-3 text-sm text-slate-700 ${alignClass(align)}">${formatInline(row[colIdx] ?? "")}</td>`;
                  }).join("")}</tr>`,
              )
              .join("")}</tbody>`
          : "";

      out.push(
        `<div class="my-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs"><table class="min-w-full border-collapse">${thead}${tbody}</table></div>`,
      );
      continue;
    }

    if (!trimmed) {
      out.push('<div class="h-3"></div>');
    } else if (trimmed.startsWith("### ")) {
      out.push(`<h3 class="mt-7 mb-2.5 text-xl font-bold text-slate-900">${formatInline(trimmed.slice(4))}</h3>`);
    } else if (trimmed.startsWith("## ")) {
      out.push(`<h2 class="mt-9 mb-3 text-2xl font-bold tracking-tight text-slate-900">${formatInline(trimmed.slice(3))}</h2>`);
    } else if (trimmed.startsWith("# ")) {
      out.push(`<h1 class="mt-9 mb-4 text-3xl font-extrabold tracking-tight text-slate-900">${formatInline(trimmed.slice(2))}</h1>`);
    } else if (trimmed.startsWith("> ")) {
      out.push(
        `<blockquote class="my-4 rounded-r-xl border-l-4 border-blue-500 bg-blue-50/50 py-3 px-4 text-base italic text-slate-700">${formatInline(trimmed.slice(2))}</blockquote>`,
      );
    } else if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      out.push(`<li class="ml-6 list-disc text-base leading-relaxed text-slate-700">${formatInline(trimmed.slice(2))}</li>`);
    } else {
      out.push(`<p class="text-base leading-relaxed text-slate-700">${formatInline(line)}</p>`);
    }
  }

  return out.join("\n");
}

export function BlogPostContent({ post }: { post: BlogPost }) {
  const { locale } = useLanguage();
  const prefix = locale === "id" ? "/id" : "";
  const isId = locale === "id";

  return (
    <main className="flex-1 bg-white py-10 sm:py-14">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          href={`${prefix}/blog`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-primary"
        >
          <LuArrowLeft className="h-4 w-4" />
          {isId ? "Kembali ke Blog" : "Back to Blog"}
        </Link>

        <header className="mt-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="mt-3 text-lg leading-relaxed text-slate-600">{post.excerpt}</p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-5 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-800">
              <LuUser className="h-4 w-4 text-primary" />
              {post.author_name}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <LuCalendar className="h-4 w-4 text-slate-400" />
              {formatReleaseDateLocalized(post.published_at || post.created_at, locale)}
            </span>
          </div>
        </header>

        {post.cover_image_url && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xs">
            <img
              src={resolveBlogMediaUrl(post.cover_image_url)}
              alt={post.title}
              className="max-h-[460px] w-full object-cover"
            />
          </div>
        )}

        <div
          className="mt-8 space-y-2"
          dangerouslySetInnerHTML={{ __html: renderBlogMarkdown(post.content) }}
        />

        {post.tags && post.tags.length > 0 && (
          <footer className="mt-10 border-t border-slate-100 pt-6">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`${prefix}/blog?tag=${encodeURIComponent(tag)}`}
                  className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <LuTag className="h-3 w-3" />
                  {tag}
                </Link>
              ))}
            </div>
          </footer>
        )}
      </article>
    </main>
  );
}
