import { blogPosts, type BlogPost } from "./posts";

const phoneDisplay = "(689) 588-2424";
const phoneHref = "tel:+16895882424";
const bookingHref = "https://online-booking.workiz.com/?ac=e2e3c5fe2b065e72e581cd8467c7836c116c0ebe2f5e1c80f3e8786adb3397be";

export type ArticleSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ArticleFaq = {
  question: string;
  answer: string;
};

type ArticlePageProps = {
  post: BlogPost;
  intro: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
};

function CalendarCheck() {
  return (
    <span className="article-book-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M7 3v3M17 3v3M4.5 9h15M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <path d="m8.5 14 2.1 2.1 4.9-5" />
      </svg>
    </span>
  );
}

export default function ArticlePage({ post, intro, sections, faqs }: ArticlePageProps) {
  const canonicalUrl = `https://commercial.pro-miller.com/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `https://commercial.pro-miller.com${post.image}`,
    datePublished: post.isoDate,
    dateModified: post.isoDate,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: "pro miller appliance repair" },
    publisher: { "@type": "Organization", name: "pro miller appliance repair" },
    about: post.category,
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main className="article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <header className="blog-site-header">
        <div className="blog-header-inner">
          <a href="/" aria-label="pro miller commercial appliance repair home">
            <img src="/media/pro-miller-commercial-logo.png" alt="pro miller commercial appliance repair" />
          </a>
          <nav aria-label="Blog navigation">
            <a href="/">Commercial repair</a>
            <a href="/blog">Repair guides</a>
          </nav>
          <a className="blog-header-call" href={phoneHref}><span>Call now</span><strong>{phoneDisplay}</strong></a>
        </div>
      </header>

      <article>
        <div className="article-hero">
          <div className="article-hero-copy">
            <p className="article-breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Repair guides</a><span>/</span>{post.category}</p>
            <p className="article-category">{post.category}</p>
            <h1>{post.title}</h1>
            <p className="article-deck">{intro}</p>
            <div className="article-meta"><span>{post.updated}</span><i /><span>{post.readTime}</span><i /><span>Central Florida commercial service</span></div>
          </div>
          <img src={post.image} alt={post.alt} />
        </div>

        <div className="article-layout">
          <div className="article-content">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.bullets && (
                  <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                )}
              </section>
            ))}

            <section className="article-faq">
              <p className="article-category">Common questions</p>
              <h2>What Orlando commercial operators ask</h2>
              {faqs.map((faq) => (
                <details key={faq.question}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </section>
          </div>

          <aside className="article-aside">
            <p className="article-category">Need on-site diagnostics?</p>
            <h2>Get the equipment checked at your location.</h2>
            <p>Commercial diagnostic visits are paid. Call for pricing and current availability.</p>
            <a className="article-call" href={phoneHref}>Call {phoneDisplay}</a>
            <a className="article-book" href={bookingHref} target="_blank" rel="noopener noreferrer"><CalendarCheck /><span>Book commercial service</span></a>
            <small>Monday–Saturday, 8:00 AM–6:00 PM. Evening and weekend service may be available by appointment.</small>
          </aside>
        </div>
      </article>

      <section className="related-guides">
        <div>
          <p className="article-category">Keep reading</p>
          <h2>More commercial repair guides</h2>
        </div>
        <div className="related-grid">
          {relatedPosts.map((item) => (
            <a href={`/blog/${item.slug}`} key={item.slug}>
              <span>{item.category}</span>
              <strong>{item.title}</strong>
              <i>Read guide →</i>
            </a>
          ))}
        </div>
      </section>

      <footer className="blog-footer">
        <div>
          <span>© 2026 pro miller appliance repair</span>
          <a href="/">Commercial appliance repair in Orlando</a>
          <a href="mailto:promillerappliancerepair@gmail.com">promillerappliancerepair@gmail.com</a>
        </div>
      </footer>
    </main>
  );
}
