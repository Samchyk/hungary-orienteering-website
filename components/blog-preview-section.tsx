'use client';

import Link from 'next/link';
import { blogArticles } from '@/lib/blog-data';

export default function BlogPreviewSection() {
  const featured = blogArticles.filter(a => a.featured).slice(0, 3);

  return (
    <section className="section-spacing">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 flex justify-between items-end">
          <div>
            <h2 className="text-primary">Legújabb cikkek</h2>
            <p className="text-lg text-muted-foreground mt-4">
              Olvasd el a legújabb tanácsokat és cikkeket az orientációs futásról.
            </p>
          </div>
          <Link
            href="/blog"
            className="hidden md:inline-block px-6 py-2 text-primary border-b-2 border-primary hover:opacity-80 transition-opacity"
          >
            Összes cikk
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {featured.map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="group"
            >
              <article className="flex flex-col h-full">
                <div className="mb-4 flex items-center gap-2">
                  <span className="text-xs font-semibold tracking-widest text-primary">
                    {article.topic}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-foreground mb-3 group-hover:text-primary transition-colors leading-tight">
                  {article.title}
                </h3>
                <p className="text-muted-foreground mb-4 flex-grow">
                  {article.excerpt}
                </p>
                <div className="text-sm text-primary group-hover:translate-x-1 transition-transform">
                  Olvass tovább →
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-block px-8 py-3 border-2 border-primary text-primary hover:bg-primary/5 transition-colors font-medium"
          >
            Összes cikk megtekintése
          </Link>
        </div>
      </div>
    </section>
  );
}
