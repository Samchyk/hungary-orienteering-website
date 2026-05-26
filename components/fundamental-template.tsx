'use client';

import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/header';
import Footer from '@/components/footer';

interface FundamentalTemplateProps {
  title: string;
  content: string;
  image?: string;
}

export default function FundamentalTemplate({ title, content, image }: FundamentalTemplateProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <section className="section-spacing">
          <div className="max-w-4xl mx-auto">
            <Link
              href="/fundamentals"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
            >
              ← Vissza az alapokhoz
            </Link>

            <div className="grid md:grid-cols-3 gap-8 md:gap-10 mb-12 items-start">
              <div className="md:col-span-2">
                <h1 className="text-primary">{title}</h1>
              </div>
              {image && (
                <div className="relative aspect-square overflow-hidden rounded-lg shadow-lg">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              )}
            </div>

            <article className="prose prose-lg max-w-none">
              <div className="space-y-8 text-foreground">
                {content.split('\n\n').map((section, idx) => {
                  if (section.startsWith('##')) {
                    const headingText = section.replace('## ', '').trim();
                    return (
                      <div key={idx}>
                        <h2 className="text-3xl font-medium mb-4 mt-8 text-foreground">{headingText}</h2>
                      </div>
                    );
                  }
                  if (section.startsWith('###')) {
                    const headingText = section.replace('### ', '').trim();
                    return (
                      <h3 key={idx} className="text-xl font-medium mb-3 mt-6 text-foreground">{headingText}</h3>
                    );
                  }
                  if (section.startsWith('-') || section.startsWith('1.')) {
                    return (
                      <ul key={idx} className="list-disc list-inside space-y-2 text-muted-foreground ml-4">
                        {section.split('\n').map((item, i) => (
                          <li key={i} className="leading-relaxed">
                            {item.replace(/^[-1-9.]\s*/, '').replace(/\*\*/g, '')}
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

            <div className="mt-16 pt-8 border-t border-border">
              <Link
                href="/fundamentals"
                className="inline-block px-8 py-3 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
              >
                Vissza az alapokhoz
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
