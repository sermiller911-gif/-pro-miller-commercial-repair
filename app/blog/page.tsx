import type { Metadata } from "next";
import { blogPosts } from "./posts";

export const metadata: Metadata = {
  title: "Commercial Appliance Repair Blog | Orlando, Florida",
  description: "Commercial appliance repair guides for Orlando restaurants, hospitality operators, property managers, and Central Florida businesses.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Commercial Appliance Repair Guides | pro miller appliance repair",
    description: "Practical commercial refrigeration, ice machine, oven, dishwasher, and restaurant equipment repair guidance for Central Florida businesses.",
    url: "/blog",
    type: "website",
  },
};

const phoneDisplay = "(689) 588-2424";
const phoneHref = "tel:+16895882424";

export default function BlogPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Commercial appliance repair guides",
    description: "Practical commercial equipment repair information for Central Florida businesses.",
    url: "https://commercial.pro-miller.com/blog",
    hasPart: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `https://commercial.pro-miller.com/blog/${post.slug}`,
      dateModified: post.isoDate,
    })),
  };

  return (
    <main className="blog-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <header className="blog-site-header">
        <div className="blog-header-inner">
          <a href="/" aria-label="pro miller commercial appliance repair home">
            <img src="/media/pro-miller-commercial-logo.png" alt="pro miller commercial appliance repair" />
          </a>
          <nav aria-label="Blog navigation">
            <a href="/">Commercial repair</a>
            <a href="/blog" aria-current="page">Repair guides</a>
          </nav>
          <a className="blog-header-call" href={phoneHref}><span>Call now</span><strong>{phoneDisplay}</strong></a>
        </div>
      </header>

      <section className="blog-index-hero">
        <p className="kicker">Commercial repair knowledge</p>
        <h1>Guides for the equipment your business depends on.</h1>
        <p>Clear, practical information about commercial refrigeration, restaurant equipment, ice machines, ovens, dishwashers, and laundry equipment in Greater Orlando and Central Florida.</p>
      </section>

      <section className="blog-index-grid" aria-label="Commercial repair articles">
        {blogPosts.map((post) => (
          <article className="blog-index-card" key={post.slug}>
            <a className="blog-index-image" href={`/blog/${post.slug}`}>
              <img src={post.image} alt={post.alt} />
              <span>{post.category}</span>
            </a>
            <div>
              <p>{post.updated} · {post.readTime}</p>
              <h2><a href={`/blog/${post.slug}`}>{post.title}</a></h2>
              <p>{post.excerpt}</p>
              <a href={`/blog/${post.slug}`}>Read the guide <span>→</span></a>
            </div>
          </article>
        ))}
      </section>

      <section className="blog-growth-note">
        <div>
          <p className="article-category">Future field notes</p>
          <h2>A useful format for real repair examples</h2>
        </div>
        <p>Each future case study can record the equipment and model, the customer-reported symptom, diagnostic findings, repair performed, final result, service area, and an approved price range. That keeps every post useful, specific, and honest.</p>
      </section>

      <section className="blog-index-cta">
        <div>
          <p className="article-category">Commercial service</p>
          <h2>Have an equipment problem now?</h2>
          <p>Call for the fastest response and current appointment availability.</p>
        </div>
        <a href={phoneHref}>Call {phoneDisplay}</a>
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
