'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { blogArticles } from '@/lib/blog-data';
import { notFound } from 'next/navigation';

interface BlogArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = blogArticles.find(a => a.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = blogArticles
    .filter(a => a.topic === article.topic && a.id !== article.id)
    .slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="section-spacing">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
            >
              ← Vissza a bloghoz
            </Link>

            <div className="mb-12">
              <span className="text-xs font-semibold tracking-widest text-primary mb-4 inline-block">
                {article.topic}
              </span>
              <h1 className="text-primary mb-6">{article.title}</h1>
            </div>

            <article className="prose prose-lg max-w-none mb-16">
              <div className="space-y-6 text-foreground leading-relaxed">
                {article.content
                  .split('\n\n')
                  .filter(section => section.trim())
                  .map((section, idx) => {
                    if (section.startsWith('## ')) {
                      const title = section.replace('## ', '').trim();
                      return (
                        <h2 key={idx} className="text-2xl font-medium mt-8 mb-4 text-foreground">
                          {title}
                        </h2>
                      );
                    }
                    if (section.startsWith('### ')) {
                      const title = section.replace('### ', '').trim();
                      return (
                        <h3 key={idx} className="text-lg font-medium mt-6 mb-3 text-foreground">
                          {title}
                        </h3>
                      );
                    }
                    if (section.match(/^[-1-9\.]/m)) {
                      return (
                        <ul key={idx} className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                          {section
                            .split('\n')
                            .filter(line => line.trim())
                            .map((item, i) => (
                              <li key={i} className="leading-relaxed">
                                {item.replace(/^[-1-9\.\s]*/, '').replace(/\*\*/g, '')}
                              </li>
                            ))}
                        </ul>
                      );
                    }
                    return (
                      <p key={idx} className="leading-relaxed text-muted-foreground">
                        {section.replace(/\*\*/g, '')}
                      </p>
                    );
                  })}
              </div>
            </article>

            {relatedArticles.length > 0 && (
              <div className="mt-16 pt-12 border-t border-border">
                <h2 className="text-2xl font-medium text-foreground mb-8">Kapcsolódó cikkek</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {relatedArticles.map(related => (
                    <Link
                      key={related.id}
                      href={`/blog/${related.slug}`}
                      className="group p-6 bg-card border border-border hover:border-primary hover:bg-primary/5 transition-all"
                    >
                      <span className="text-xs font-semibold tracking-widest text-primary mb-2 inline-block">
                        {related.topic}
                      </span>
                      <h3 className="font-medium text-foreground group-hover:text-primary transition-colors mb-2 leading-tight">
                        {related.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {related.excerpt}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
