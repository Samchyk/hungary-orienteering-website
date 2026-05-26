import Header from '@/components/header';
import Footer from '@/components/footer';
import Link from 'next/link';
import { blogArticles } from '@/lib/blog-data';

export default function BlogPage() {
  const sorted = [...blogArticles].reverse();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="section-spacing">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
            >
              ← Vissza
            </Link>
            <h1 className="text-primary mb-6">Blog</h1>
            <p className="text-lg text-muted-foreground mb-12">
              Olvasd el a legújabb tanácsokat és cikkeket az orientációs futásról.
            </p>

            <div className="space-y-8">
              {sorted.map((article) => (
                <article key={article.id} className="pb-8 border-b border-border last:border-0">
                  <Link href={`/blog/${article.slug}`} className="group">
                    <div className="flex justify-between items-start gap-6 mb-4">
                      <div>
                        <span className="text-xs font-semibold tracking-widest text-primary mb-3 inline-block">
                          {article.topic}
                        </span>
                        <h2 className="text-2xl font-medium text-foreground group-hover:text-primary transition-colors mb-3 leading-tight">
                          {article.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {article.excerpt}
                    </p>
                    <div className="text-sm text-primary group-hover:translate-x-1 transition-transform inline-block">
                      Olvass tovább →
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
