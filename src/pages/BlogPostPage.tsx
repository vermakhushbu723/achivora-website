import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { CalendarDays, Clock } from '@/components/BrandIcon';
import { Link, useParams } from '@tanstack/react-router';
import { BLOG_POSTS } from '@/data/blog';
import { postMeta } from '@/data/postMeta';
import Art from '@/components/media/Art';
import { ORIGIN, useJsonLd } from '@/lib/jsonLd';
import { Reveal, Section, SectionHeading } from '@/components/home/Section';
import BuildTogether from '@/components/home/BuildTogether';
import NotFoundPage from './NotFoundPage';
import HeroBackdrop from '@/components/media/HeroBackdrop';
import { usePageMeta } from '@/hooks/usePageMeta';

/** Render inline markdown: [text](url) links and **bold**. */
function renderInline(text: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/;
  let remaining = text;
  let key = 0;
  while (remaining.length) {
    const m = remaining.match(pattern);
    if (!m || m.index === undefined) {
      nodes.push(remaining);
      break;
    }
    if (m.index > 0) nodes.push(remaining.slice(0, m.index));
    if (m[1] !== undefined) {
      const label = m[1];
      const url = m[2];
      if (url.startsWith('/')) {
        nodes.push(
          <Link key={key++} to={url} className="text-primary font-medium hover:underline">
            {label}
          </Link>,
        );
      } else {
        nodes.push(
          <a
            key={key++}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium hover:underline"
          >
            {label}
          </a>,
        );
      }
    } else if (m[3] !== undefined) {
      nodes.push(
        <strong key={key++} className="font-semibold text-text-main">
          {m[3]}
        </strong>,
      );
    }
    remaining = remaining.slice(m.index + m[0].length);
  }
  return nodes;
}

/** Render one body block: ## / ### headings, "- " / "1. " lists, "| a | b |" tables (first row is the header), or a paragraph. */
function BlogBlock({
  block,
  lead,
}: {
  block: string;
  lead: boolean;
}) {
  const text = block.trim();
  if (text.startsWith('## ')) {
    return (
      <h2 className="text-2xl font-bold text-text-main mt-10 mb-4 leading-snug">
        {renderInline(text.slice(3))}
      </h2>
    );
  }
  if (text.startsWith('### ')) {
    return (
      <h3 className="text-lg font-semibold text-text-main mt-8 mb-3">
        {renderInline(text.slice(4))}
      </h3>
    );
  }
  if (text.startsWith('- ')) {
    const items = text.split('\n').map((l) => l.replace(/^-\s+/, ''));
    return (
      <ul className="list-disc pl-6 mb-6 space-y-2 text-text-body leading-relaxed">
        {items.map((it, j) => (
          <li key={j}>{renderInline(it)}</li>
        ))}
      </ul>
    );
  }
  if (/^\d+\. /.test(text)) {
    const items = text.split('\n').map((l) => l.replace(/^\d+\.\s+/, ''));
    return (
      <ol className="list-decimal pl-6 mb-6 space-y-2 text-text-body leading-relaxed">
        {items.map((it, j) => (
          <li key={j}>{renderInline(it)}</li>
        ))}
      </ol>
    );
  }
  if (text.startsWith('| ')) {
    const [head, ...rows] = text
      .split('\n')
      .map((l) => l.replace(/^\|\s*|\s*\|$/g, '').split(/\s*\|\s*/));
    return (
      <div className="overflow-x-auto mb-6 rounded-xl border border-border">
        <table className="w-full min-w-[30rem] text-left text-[15px] text-text-body">
          <thead className="bg-surface-2 text-text-main">
            <tr>
              {head.map((cell, j) => (
                <th key={j} scope="col" className="px-4 py-3 font-semibold">
                  {renderInline(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className="border-t border-border align-top">
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-3">
                    {renderInline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <p
      className={
        lead
          ? 'text-xl text-text-main leading-relaxed font-medium mb-6'
          : 'text-text-body leading-relaxed mb-6'
      }
    >
      {renderInline(text)}
    </p>
  );
}

/** Questions under a "Frequently asked questions" heading, written as "**Question?** Answer". */
function faqEntries(body: readonly string[]) {
  const start = body.indexOf('## Frequently asked questions');
  if (start < 0) return [];
  const rest = body.slice(start + 1);
  const end = rest.findIndex((block) => block.startsWith('## '));
  return (end < 0 ? rest : rest.slice(0, end)).flatMap((block) => {
    const m = block.match(/^\*\*([^*]+\?)\*\*\s+([\s\S]+)$/);
    if (!m) return [];
    const text = m[2].replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '');
    return [{ '@type': 'Question', name: m[1], acceptedAnswer: { '@type': 'Answer', text } }];
  });
}

export default function BlogPostPage() {
  const { slug } = useParams({ strict: false }) as { slug?: string };
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  usePageMeta({
    title: post?.seoTitle ?? post?.title ?? 'Article not found',
    description: post?.excerpt ?? '',
    path: `/blog/${slug ?? ''}`,
  });

  useJsonLd(
    'ld-article',
    post
      ? {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          keywords: post.tags?.join(', '),
          datePublished: new Date(`${post.date} 12:00 UTC`).toISOString().slice(0, 10),
          author: post.author
            ? { '@type': 'Person', name: post.author }
            : { '@id': `${ORIGIN}/#organization` },
          publisher: { '@id': `${ORIGIN}/#organization` },
          mainEntityOfPage: `${ORIGIN}/blog/${post.slug}`,
        }
      : null,
  );

  const faq = post ? faqEntries(post.body) : [];
  useJsonLd(
    'ld-faq',
    faq.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq } : null,
  );

  if (!post) return <NotFoundPage />;

  const meta = postMeta(post);

  const related = BLOG_POSTS.filter(
    (p) => p.category === post.category && p.slug !== post.slug,
  ).slice(0, 3);
  const fallback = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const more = related.length ? related : fallback;

  return (
    <div>
      {/* Hero */}
      <section className="relative pt-12 pb-12 overflow-hidden bg-hero-gradient">
        <HeroBackdrop />
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/25 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-6">
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
          </nav>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-white/15 text-white border border-white/20">
            {post.category}
          </span>

          <h1 className="mt-5 text-2xl sm:text-3xl lg:text-[2.4rem] font-bold text-white leading-[1.15]">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 mt-6 text-white/60 text-sm">
            <span className="inline-flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              {post.date}
            </span>
            <span>{`By ${meta.author}`}</span>
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <Section band="surface">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="rounded-2xl overflow-hidden shadow-card-hover aspect-[16/10] mb-10">
              <Art scene={meta.scene} label={post.imageAlt ?? `Illustration for the article: ${post.title}`} />
            </div>
          </Reveal>

          <article>
            {post.body.map((raw, i) => (
              <Reveal key={i} delay={Math.min(i, 5) * 40}>
                <BlogBlock block={raw} lead={i === 0} />
              </Reveal>
            ))}
          </article>

          {post.tags && (
            <ul aria-label="Tags" className="flex flex-wrap gap-2 mt-8">
              {post.tags.map((tag) => (
                <li key={tag} className="px-3 py-1 rounded-full bg-surface-2 border border-border text-sm text-text-sub">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <aside className="mt-10 rounded-2xl bg-tint-green border border-primary/20 p-6">
            <h2 className="text-lg font-bold text-text-main">{`Need help with this? See our ${meta.service.label} page`}</h2>
            <p className="mt-2 text-text-sub leading-relaxed">{meta.service.description}</p>
            <Link to={meta.servicePath} className="mt-3 inline-flex items-center gap-1.5 text-primary font-bold hover:underline">
              {meta.service.title}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </aside>

          <div className="flex flex-col sm:flex-row gap-3 mt-10 pt-8 border-t border-border">
            <Link
              to="/blog"
              className="btn-secondary text-base px-6 py-3"
            >
              <ArrowLeft className="h-5 w-5" />
              All articles
            </Link>
            <Link
              to="/contact"
              className="btn-primary text-base px-6 py-3"
            >
              Talk To Our Experts
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </Section>

      {/* Related posts */}
      <Section band="canvas">
        <SectionHeading eyebrow="Keep Reading" title="Related articles" />

        <div className="grid md:grid-cols-3 gap-6">
          {more.map((item, i) => (
            <Reveal key={item.slug} delay={i * 80}>
              <Link
                to="/blog/$slug" params={{ slug: item.slug }}
                className="surface-card h-full w-full overflow-hidden flex flex-col text-left group hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Art scene={postMeta(item).scene} label={`Illustration for the article: ${item.title}`} />
                  <span className="absolute top-4 left-4 tag bg-white/90 text-primary backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>
                <div className="p-6 flex-1">
                  <h3 className="font-bold text-text-main text-base leading-snug mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-text-sub text-[15px] leading-relaxed">{item.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <BuildTogether />
    </div>
  );
}
