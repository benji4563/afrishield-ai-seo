import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Faq } from '@/components/ui/Faq';
import { ShareButtons } from '@/components/blog/ShareButtons';
import { POSTS, type PostMeta } from '@/lib/posts';
import { SITE, SITE_URL } from '@/lib/site';

export function TableOfContents({ items }: { items: ReadonlyArray<{ id: string; label: string }> }) {
  return (
    <nav aria-label="On this page" className="border border-ink/10 bg-white p-6">
      <p className="eyebrow-light">On this page</p>
      <ol className="mt-4 space-y-2.5">
        {items.map((item, i) => (
          <li key={item.id} className="flex gap-3 text-small">
            <span className="font-mono text-mute">{String(i + 1).padStart(2, '0')}</span>
            <a href={`#${item.id}`} className="text-slate underline-offset-4 hover:text-green-600 hover:underline">
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ShortAnswer({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-l-4 border-green-600 bg-green-50 p-6 md:p-7">
      <p className="text-lead text-green-800">
        <strong className="font-display font-bold">Short answer:</strong> {children}
      </p>
    </div>
  );
}

/**
 * The next step matched to the post's search intent, placed right after the
 * ShortAnswer (answer-first-content standard, 2026-12-05). One sentence and one
 * internal link. Clicks are tracked as cta_click with location `blog_next_step`.
 */
export function NextStep({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-body text-slate">
      <span>{children}</span>
      <Link
        href={href}
        data-cta-location="blog_next_step"
        data-cta-target={href}
        className="font-semibold text-green-700 underline decoration-green-600/40 underline-offset-4 hover:text-green-600 hover:decoration-green-600"
      >
        {label} &rarr;
      </Link>
    </p>
  );
}

/**
 * WhatsApp box at the end of posts written for Cameroon (approved by Ben
 * 2026-12-15 and 2026-12-30) and, since January 2027, Kenya. The message is pre-filled with the post title so
 * we know which article the person read; they send it themselves. Clicks are
 * tracked as whatsapp_click with location `blog_whatsapp_box`.
 */
export function WhatsAppBox({ post }: { post: PostMeta }) {
  const fr = post.lang === 'fr';
  const message = fr
    ? `Bonjour AfriShield, je viens de lire votre article « ${post.cardTitle} ». Ma question : `
    : `Hello AfriShield, I have just read your article "${post.cardTitle}". My question: `;

  return (
    <aside className="mt-14 border-l-4 border-green-600 bg-green-50 p-6 md:p-7">
      <p className="font-display text-[19px] font-semibold text-green-800">
        {fr ? 'Une question sur votre établissement ?' : 'A question about your own business?'}
      </p>
      <p className="mt-3 text-body text-green-800">
        {fr
          ? 'Écrivez-nous sur WhatsApp, en français ou en anglais. Donnez le nom de votre établissement et votre ville.'
          : 'Write to us on WhatsApp, in English or French. Tell us the name of your business and your town.'}
      </p>
      <a
        href={`${SITE.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        data-cta-location="blog_whatsapp_box"
        className="mt-5 inline-block py-2 font-semibold text-green-700 underline decoration-green-600/40 underline-offset-4 hover:text-green-600 hover:decoration-green-600"
      >
        {fr ? 'Poser ma question sur WhatsApp' : 'Ask my question on WhatsApp'} &rarr;
      </a>
    </aside>
  );
}

export function Scene({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-10 border-y border-ink/10 py-8">
      <div className="space-y-5 text-lead text-slate">{children}</div>
      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
        Illustrative composite — not a client, not a testimonial
      </p>
    </div>
  );
}

export function AuthorBio() {
  return (
    <aside className="mt-14 border border-ink/10 bg-white p-7">
      <p className="eyebrow-light">Who wrote this</p>
      <p className="mt-4 text-small body-dim-light">
        Written by the AfriShield AI SEO team — the same people who would run your keyword
        map, publish your pages, and sign the monthly report. Everything here is drawn from
        work we have actually done, and where we have not done it yet, we say so.
      </p>
      <a
        href="mailto:benji@afrishieldai.com"
        className="mt-5 inline-block font-mono text-label uppercase text-green-600 hover:text-green-500"
      >
        Argue with us — benji@afrishieldai.com
      </a>
    </aside>
  );
}

export function RelatedPosts({ current }: { current: string }) {
  const related = POSTS.filter((post) => post.slug !== current);
  if (related.length === 0) return null;

  return (
    <aside className="mt-14">
      <p className="eyebrow-light">Read next</p>
      <ul className="mt-5 space-y-px bg-ink/10">
        {related.map((post) => (
          <li key={post.slug} className="bg-white p-6">
            <Link href={`/blog/${post.slug}`} className="font-display text-[17px] font-semibold hover:text-green-600">
              {post.cardTitle}
            </Link>
            <p className="mt-2 text-small body-dim-light">{post.description}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export function PostShell({
  post,
  toc,
  faq,
  children,
}: {
  post: PostMeta;
  toc: ReadonlyArray<{ id: string; label: string }>;
  faq: ReadonlyArray<{ q: string; a: string }>;
  children: React.ReactNode;
}) {
  // A French post formatted with an English locale renders "16 October 2026"
  // under a French headline, which is the kind of detail a francophone reader
  // notices immediately and a crawler reads as a language mismatch.
  const locale = post.lang === 'fr' ? 'fr-FR' : 'en-GB';
  const published = new Date(post.published).toLocaleDateString(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    // `lang` belongs on the article, not the document: the root layout declares
    // `en` for the site chrome, which stays accurate, while the post's own
    // prose declares its real language. HTML allows `lang` on any element and
    // the nearest ancestor wins, so this correctly scopes French content.
    <article lang={post.lang ?? 'en'}>
      <header className="surface-dark pb-[70px] pt-[140px]">
        <div className="container-page">
          <div className="container-inner">
            <nav aria-label="Breadcrumb" className="font-mono text-label uppercase text-white/40">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span aria-hidden="true"> / </span>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </nav>
            <p className="mt-8 eyebrow-dark">{post.category}</p>
            <h1 className="h1 mt-5 max-w-[22ch]">{post.title}</h1>
            <p className="mt-7 max-w-[60ch] text-lead body-dim">{post.lede ?? post.description}</p>
            <p className="mt-8 font-mono text-label uppercase text-white/35">
              <time dateTime={post.published}>{published}</time>
              <span aria-hidden="true"> · </span>
              {post.readingMinutes} min read
            </p>
          </div>
        </div>
      </header>

      <div className="surface-light section">
        <div className="container-page">
          <div className="container-inner">
            <div className="grid gap-12 lg:grid-cols-[240px_1fr] lg:items-start">
              <div className="lg:sticky lg:top-[100px]">
                <TableOfContents items={toc} />
              </div>

              <div className="min-w-0 max-w-prose">
                <ShareButtons
                  url={`${SITE_URL}/blog/${post.slug}`}
                  title={post.title}
                  className="mt-0 border-t-0 pt-0"
                />

                <div className="post-body">{children}</div>

                <ShareButtons url={`${SITE_URL}/blog/${post.slug}`} title={post.title} />

                <section id="faq" className="mt-16">
                  <h2 className="h2">Questions people actually ask</h2>
                  <p className="mt-4 text-small body-dim-light">
                    Short, direct answers to the questions people ask most often about this topic.
                  </p>
                  <div className="mt-8">
                    <Faq items={faq} />
                  </div>
                </section>

                {(post.lang === 'fr' || post.market) && <WhatsAppBox post={post} />}

                <AuthorBio />
                <RelatedPosts current={post.slug} />

                <div className="mt-14 border border-ink/10 bg-white p-8">
                  <h2 className="h3">Want this run for your business?</h2>
                  <p className="mt-3 text-small body-dim-light">
                    Thirty minutes, and you keep the audit findings whether or not you hire us.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button href="/contact" variant="accent-light">
                      Book a call
                    </Button>
                    <Button href="/pricing" variant="ghost-light">
                      See pricing
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
