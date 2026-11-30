import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Calendar, Clock } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import FAQAccordion from '@/components/FAQAccordion';
import CtaBanner from '@/components/CtaBanner';
import JsonLd from '@/components/JsonLd';
import { GUIDE_ARTICLES } from '@/lib/data';
import { getArticleSchema, getBreadcrumbSchema, getFAQSchema } from '@/lib/seo';

interface GuideArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return GUIDE_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: GuideArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);
  if (!article) {
    return { title: 'Guide Not Found | PHS Energy' };
  }
  return {
    title: `${article.title} | PHS Energy Nigeria`,
    description: article.directAnswer,
    alternates: { canonical: `/ev-guide/${article.slug}` },
  };
}

export default async function GuideArticlePage({ params }: GuideArticlePageProps) {
  const { slug } = await params;
  const article = GUIDE_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const otherArticles = GUIDE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'EV Guide', path: '/ev-guide' },
            { name: article.title, path: `/ev-guide/${article.slug}` },
          ]),
          getArticleSchema({
            title: article.title,
            description: article.directAnswer,
            slug: article.slug,
            updatedAtIso: article.updatedAtIso,
          }),
          getFAQSchema(article.faqs),
        ]}
      />

      <PageHeader
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Nigeria EV Guide', href: '/ev-guide' },
          { label: article.pillar },
        ]}
        eyebrow={article.pillar}
        title={article.title}
        directAnswer={article.directAnswer}
      />

      <article className="max-w-[820px] mx-auto px-6 sm:px-8 py-14 space-y-10">
        {/* Metadata Bar — clean unboxed typography */}
        <div className="flex flex-wrap items-center gap-5 pb-6 border-b border-[#E3E8F0] text-[13px] text-[#6B7585]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#0A54E1]" />
            {article.updatedLabel}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#0A54E1]" />
            {article.readTime}
          </span>
          <span>By PHS Energy Technical Team · Nigeria</span>
        </div>

        {/* Article Sections */}
        {article.sections.map((sec) => (
          <section key={sec.heading} className="space-y-4">
            <h2 className="font-display text-[24px] sm:text-[28px] font-bold tracking-[-0.02em] text-[#0B1220] leading-snug">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p) => (
              <p
                key={p}
                className="text-[16px] leading-[1.78] text-[#4B5565]"
              >
                {p}
              </p>
            ))}
            {sec.bullets && (
              <ul className="space-y-3 pt-2 rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-6">
                {sec.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-[15px] text-[#0B1220] leading-relaxed"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#0A54E1] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* Contextual Product CTA Box */}
        <div className="rounded-[24px] bg-[#F1F4F9] border border-[#D4E0F7] p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0A54E1]">
              Recommended Next Step
            </p>
            <p className="font-display text-[20px] font-bold text-[#0B1220]">
              {article.relatedProductLabel}
            </p>
          </div>
          <Link
            href={article.relatedProductHref}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0A54E1] hover:bg-[#0844B8] text-white text-[14px] font-semibold px-7 py-3.5 shrink-0 transition-colors"
          >
            View Hardware
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Article FAQs */}
        {article.faqs.length > 0 && (
          <div className="pt-8 border-t border-[#E3E8F0]">
            <h2 className="font-display text-[24px] sm:text-[28px] font-bold text-[#0B1220] mb-6">
              Quick Questions on This Topic
            </h2>
            <FAQAccordion items={article.faqs} defaultOpenIndex={0} />
          </div>
        )}

        <div className="pt-4">
          <Link
            href="/ev-guide"
            className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#0A54E1] hover:text-[#0844B8]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to all Nigeria EV Guides
          </Link>
        </div>
      </article>

      {/* Related Guides */}
      <section className="max-w-[1120px] mx-auto px-6 sm:px-8 py-14 border-t border-[#E3E8F0]">
        <h2 className="font-display text-[24px] sm:text-[28px] font-bold text-[#0B1220] mb-8">
          Continue reading
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherArticles.map((item) => (
            <Link
              key={item.slug}
              href={`/ev-guide/${item.slug}`}
              className="group rounded-[24px] bg-[#F1F4F9] border border-[#E3E8F0] p-6 flex flex-col justify-between hover:border-[#C8D9F8] transition-colors"
            >
              <div>
                <p className="text-[12px] text-[#6B7585] mb-2">
                  {item.pillar} · {item.readTime}
                </p>
                <h3 className="font-display text-[17px] font-bold text-[#0B1220] group-hover:text-[#0A54E1] transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0A54E1]">
                Read guide
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <CtaBanner
        headline="Ready to specify the right charger for your property?"
        subtext="Request a tailored Naira quote or free site survey from PHS Energy’s engineers across Nigeria."
        primaryCta={{ label: 'Request a Quote', href: '/contact' }}
        secondaryCta={{ label: 'Book Free Site Survey', href: '/installation' }}
      />
    </>
  );
}
