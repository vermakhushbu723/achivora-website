import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { CalendarDays, Clock } from '@/components/ColorIcon';
import { useNavigate, useParams } from '@tanstack/react-router';
import { BLOG_POSTS } from '@/data/blog';
import { Reveal, Section, SectionHeading } from '@/components/home/Section';
import BuildTogether from '@/components/home/BuildTogether';
import NotFoundPage from './NotFoundPage';
import HeroBackdrop from '@/components/media/HeroBackdrop';
import { usePageMeta } from '@/hooks/usePageMeta';

type NavigateFn = ReturnType<typeof useNavigate>;

/** Render inline markdown: [text](url) links and **bold**. */
function renderInline(text: string, navigate: NavigateFn): React.ReactNode[] {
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
          <a
            key={key++}
            href={url}
            onClick={(e) => {
              e.preventDefault();
              navigate({ to: url });
            }}
            className="text-primary font-medium hover:underline"
          >
            {label}
          </a>,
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
  navigate,
}: {
  block: string;
  lead: boolean;
  navigate: NavigateFn;
}) {
  const text = block.trim();
  if (text.startsWith('## ')) {
    return (
      <h2 className="text-2xl font-bold text-text-main mt-10 mb-4 leading-snug">
        {renderInline(text.slice(3), navigate)}
      </h2>
    );
  }
  if (text.startsWith('### ')) {
    return (
      <h3 className="text-lg font-semibold text-text-main mt-8 mb-3">
        {renderInline(text.slice(4), navigate)}
      </h3>
    );
  }
  if (text.startsWith('- ')) {
    const items = text.split('\n').map((l) => l.replace(/^-\s+/, ''));
    return (
      <ul className="list-disc pl-6 mb-6 space-y-2 text-text-body leading-relaxed">
        {items.map((it, j) => (
          <li key={j}>{renderInline(it, navigate)}</li>
        ))}
      </ul>
    );
  }
  if (/^\d+\. /.test(text)) {
    const items = text.split('\n').map((l) => l.replace(/^\d+\.\s+/, ''));
    return (
      <ol className="list-decimal pl-6 mb-6 space-y-2 text-text-body leading-relaxed">
        {items.map((it, j) => (
          <li key={j}>{renderInline(it, navigate)}</li>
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
                  {renderInline(cell, navigate)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r} className="border-t border-border align-top">
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-3">
                    {renderInline(cell, navigate)}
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
      {renderInline(text, navigate)}
    </p>
  );
}

export default function BlogPostPage() {
  const { slug } = useParams({ strict: false }) as { slug?: string };
  const navigate = useNavigate();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  usePageMeta({
    title: post?.title ?? 'Article not found',
    description: post?.excerpt ?? '',
    path: `/insights/${slug ?? ''}`,
  });

  if (!post) return <NotFoundPage />;

  const related = BLOG_POSTS.filter(
    (p) => p.category === post.category && p.slug !== post.slug,
  ).slice(0, 3);
  const fallback = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const more = related.length ? related : fallback;

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="relative pt-12 pb-12 overflow-hidden bg-hero-gradient">
        <HeroBackdrop image="reading" intensity="medium" />
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={post.image}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/25 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-white/60 mb-6">
            <button onClick={() => navigate({ to: '/' })} className="hover:text-white transition-colors">
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5" />
            <button onClick={() => navigate({ to: '/insights' })} className="hover:text-white transition-colors">
              Blog
            </button>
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
            {post.author && <span>By {post.author}</span>}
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
            <div className="rounded-2xl overflow-hidden shadow-card-hover aspect-[16/9] mb-10">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <article>
            {post.body.map((raw, i) => (
              <Reveal key={i} delay={Math.min(i, 5) * 40}>
                <BlogBlock block={raw} lead={i === 0} navigate={navigate} />
              </Reveal>
            ))}
          </article>

          <div className="flex flex-col sm:flex-row gap-3 mt-10 pt-8 border-t border-border">
            <button
              onClick={() => navigate({ to: '/insights' })}
              className="btn-secondary text-base px-6 py-3"
            >
              <ArrowLeft className="h-5 w-5" />
              All Insights
            </button>
            <button
              onClick={() => navigate({ to: '/contact' })}
              className="btn-primary text-base px-6 py-3"
            >
              Talk To Our Experts
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Section>

      {/* Related posts */}
      <Section band="canvas">
        <SectionHeading eyebrow="Keep Reading" title="Related articles" />

        <div className="grid md:grid-cols-3 gap-6">
          {more.map((item, i) => (
            <Reveal key={item.slug} delay={i * 80}>
              <button
                onClick={() => navigate({ to: `/insights/${item.slug}` })}
                className="surface-card h-full w-full overflow-hidden flex flex-col text-left group hover:-translate-y-1.5 transition-all duration-300"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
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
              </button>
            </Reveal>
          ))}
        </div>
      </Section>

      <BuildTogether />
    </div>
  );
}
