import ScrollEffects from "./scroll-effects";
import { blogPosts } from "./blog/posts";

const phoneDisplay = "(689) 588-2424";
const phoneHref = "tel:+16895882424";
const email = "promillerappliancerepair@gmail.com";
const bookingHref = "https://online-booking.workiz.com/?ac=e2e3c5fe2b065e72e581cd8467c7836c116c0ebe2f5e1c80f3e8786adb3397be";

const services = [
  {
    title: "Commercial refrigerators & freezers",
    copy: "Reach-ins, prep tables, undercounter units, display coolers, and commercial freezers.",
    image: "/media/commercial-refrigeration.jpg",
    alt: "Stainless commercial refrigeration equipment in a professional kitchen",
  },
  {
    title: "Walk-in coolers & freezers",
    copy: "Temperature problems, controls, evaporators, fans, and cooling-system diagnostics.",
    image: "/media/walk-in-cooler.jpg",
    alt: "Interior of a working walk-in cooler with shelving and refrigeration equipment",
  },
  {
    title: "Commercial ovens",
    copy: "Convection ovens, deck ovens, combi ovens, heating failures, controls, and airflow issues.",
    image: "/media/commercial-oven.jpg",
    alt: "Loaded rack inside a commercial restaurant oven",
  },
  {
    title: "Ranges, griddles & fryers",
    copy: "Commercial cooking lines, gas and electric ranges, griddles, and fryer equipment.",
    image: "/media/range-fryer.jpg",
    alt: "Commercial range with stainless stock pots in a restaurant kitchen",
  },
  {
    title: "Pizza & conveyor ovens",
    copy: "Pizza ovens, deck ovens, conveyor systems, burners, belts, controls, and heat problems.",
    image: "/media/pizza-oven.jpg",
    alt: "Real restaurant pizza oven operating at high heat",
  },
  {
    title: "Ice machines",
    copy: "No-ice conditions, low production, leaks, freeze cycles, bin controls, and water issues.",
    image: "/media/ice-machine.jpg",
    alt: "Commercial ice bin filled with fresh ice",
  },
  {
    title: "Commercial dishwashers",
    copy: "Door-type and undercounter machines, wash cycles, heat, pumps, drains, and controls.",
    image: "/media/commercial-dishwasher.jpg",
    alt: "Stainless door-type commercial dishwasher in a working kitchen",
  },
  {
    title: "Commercial washers & dryers",
    copy: "Laundry equipment for hotels, facilities, multi-unit properties, and commercial operators.",
    image: "/media/commercial-laundry.jpg",
    alt: "Row of commercial front-load laundry machines",
  },
];

const industries = [
  ["01", "Restaurants & cafés"],
  ["02", "Pizzerias & bakeries"],
  ["03", "Hotels & hospitality"],
  ["04", "Bars & breweries"],
  ["05", "Markets & convenience stores"],
  ["06", "Property management"],
  ["07", "Schools & institutions"],
  ["08", "Commercial laundry"],
];

const reasons = [
  ["Fast scheduling", "Same-day availability when possible, with emergency service options for urgent equipment failures."],
  ["Qualified service", "Licensed and insured commercial repair for the equipment your operation depends on."],
  ["On-site answers", "We diagnose the equipment at your location and explain the failure before repair work begins."],
  ["Clear pricing", "Commercial diagnostic visits are paid. Call for pricing and current appointment availability."],
];

const faqs = [
  ["Do you offer same-day commercial appliance repair?", "Yes, when the schedule and parts availability allow. Call early for the best chance of same-day service."],
  ["Can I request emergency, evening, or weekend service?", "Emergency service is available in some situations. Evening and weekend appointments may also be available—call to discuss the equipment and timing."],
  ["How much is a commercial diagnostic visit?", "Commercial diagnostic visits are paid. Call for pricing and scheduling details."],
  ["What commercial equipment do you repair?", "We service commercial refrigeration, restaurant equipment, pizza and conveyor ovens, commercial ovens and ranges, fryers, ice machines, dishwashers, washers, dryers, and other commercial kitchen equipment."],
  ["Which areas do you serve?", "We serve Greater Orlando, Kissimmee, Davenport, and surrounding commercial areas throughout Central Florida."],
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logo-lockup${light ? " logo-light" : ""}`}>
      <img src="/media/pro-miller-commercial-logo.png" alt="pro miller commercial appliance repair" />
    </span>
  );
}

function ToolIcon({ className }: { className: string }) {
  return (
    <span className={`floating-tool ${className}`} aria-hidden="true">
      <svg viewBox="0 0 80 80">
        <path d="M61 7a19 19 0 0 0-21 25L13 59a8 8 0 0 0 11 11l27-27A19 19 0 0 0 76 22L64 34l-12-3-3-12L61 7Z" fill="currentColor" />
        <circle cx="19" cy="64" r="3.5" fill="#fff" />
      </svg>
    </span>
  );
}

function BookingIcon() {
  return (
    <span className="booking-disc" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M7 3v3M17 3v3M4.5 9h15M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <path d="m8.5 14 2.1 2.1 4.9-5" />
      </svg>
    </span>
  );
}

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "pro miller appliance repair",
    telephone: "+1-689-588-2424",
    email,
    url: "https://commercial.pro-miller.com",
    areaServed: ["Orlando", "Kissimmee", "Davenport", "Central Florida"],
    openingHoursSpecification: [{
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    }],
    priceRange: "Call for pricing",
    serviceType: "Commercial appliance repair",
  };

  return (
    <main>
      <ScrollEffects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <header className="site-header" aria-label="Main navigation">
        <div className="header-inner">
          <a className="brand-link" href="#top" aria-label="pro miller commercial appliance repair home">
            <Logo />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#industries">Industries</a>
            <a href="#why-us">Why us</a>
            <a href="#service-area">Service area</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="header-call" href={phoneHref}>
            <span>Call now</span>
            <strong>{phoneDisplay}</strong>
          </a>
        </div>
      </header>

      <section className="hero" id="top">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <ToolIcon className="tool-one" />
        <ToolIcon className="tool-two" />
        <ToolIcon className="tool-three" />
        <div className="steam" aria-hidden="true">
          <span /><span /><span /><span /><span />
        </div>
        <div className="hero-inner">
          <div className="hero-copy reveal is-visible">
            <p className="eyebrow"><span className="pulse-dot" />Orlando commercial service</p>
            <h1>Commercial appliance repair that keeps business moving.</h1>
            <p className="hero-lead">On-site diagnostics and professional repair for restaurant equipment, commercial refrigeration, ice machines, ovens, dishwashers, and laundry equipment.</p>
            <div className="hero-actions">
              <a className="button button-red call-button" href={phoneHref}>
                <span className="call-disc">☎</span>
                <span>Call {phoneDisplay}</span>
              </a>
              <a className="button button-green booking-button" href={bookingHref} target="_blank" rel="noopener noreferrer">
                <BookingIcon />
                <span>Book commercial service</span>
              </a>
            </div>
            <div className="hero-meta">
              <span><strong>Mon–Sat</strong> 8:00 AM–6:00 PM</span>
              <i />
              <span>Evening & weekend appointments may be available</span>
            </div>
          </div>
          <div className="hero-badge" aria-label="Licensed and insured commercial service">
            <span className="badge-gear"><b>✓</b></span>
            <span><small>Commercial service</small><strong>Licensed & insured</strong></span>
          </div>
        </div>
      </section>

      <section className="trust-bar" aria-label="Commercial service advantages">
        <div className="trust-track">
          {["Same-day availability when possible", "Emergency service available", "Licensed & insured", "On-site diagnostics", "Call for pricing"].map((item) => (
            <span key={item}><b>+</b>{item}</span>
          ))}
        </div>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading reveal">
          <div>
            <p className="kicker">Commercial equipment service</p>
            <h2>Real equipment. Real business pressure. One reliable call.</h2>
          </div>
          <p>We work on the equipment behind busy restaurants, hospitality operations, commercial properties, and facilities across Central Florida.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card reveal" style={{ "--delay": `${(index % 4) * 75}ms` } as React.CSSProperties} key={service.title}>
              <img src={service.image} alt={service.alt} loading={index < 4 ? "eager" : "lazy"} />
              <span className="service-shade" />
              <div className="service-content">
                <span className="service-index">0{index + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <a href={phoneHref} aria-label={`Call about ${service.title}`}>Request service <span>↗</span></a>
              </div>
            </article>
          ))}
        </div>
        <p className="service-note reveal">We also diagnose and repair other commercial refrigeration, restaurant, and commercial kitchen equipment. Call with the make, model, and issue.</p>
      </section>

      <section className="technician-section">
        <div className="technician-visual reveal">
          <img src="/media/technician-commercial.webp" alt="pro miller technician in a black logo uniform diagnosing a commercial convection oven in a restaurant kitchen" loading="lazy" />
          <span className="scan-line" aria-hidden="true" />
          <div className="technician-tag"><span className="live-dot" />Local technician · on-site diagnostics</div>
        </div>
        <div className="technician-copy reveal">
          <p className="kicker kicker-light">Professional, local service</p>
          <h2>You know who is showing up—and why.</h2>
          <p>When critical equipment stops, you need a technician who communicates clearly and works efficiently. pro miller appliance repair provides on-site commercial diagnostics with straightforward repair options.</p>
          <ul>
            <li><span>01</span> Equipment-specific troubleshooting</li>
            <li><span>02</span> Clear explanation before repair</li>
            <li><span>03</span> Scheduling built around business operations</li>
          </ul>
          <a className="text-link" href={phoneHref}>Speak with a technician <span>→</span></a>
        </div>
      </section>

      <section className="section industries-section" id="industries">
        <div className="industries-intro reveal">
          <p className="kicker">Industries served</p>
          <h2>Built for commercial environments where downtime matters.</h2>
          <p>From one essential machine to a full food-service operation, we help Central Florida businesses get critical equipment back in service.</p>
          <a className="button button-green booking-button" href={bookingHref} target="_blank" rel="noopener noreferrer">
            <BookingIcon />
            <span>Book commercial service</span>
          </a>
        </div>
        <div className="industry-list">
          {industries.map(([number, industry], index) => (
            <div className="industry-item reveal" style={{ "--delay": `${(index % 4) * 70}ms` } as React.CSSProperties} key={industry}>
              <span>{number}</span><strong>{industry}</strong><i>↗</i>
            </div>
          ))}
        </div>
      </section>

      <section className="why-section" id="why-us">
        <div className="section">
          <div className="why-heading reveal">
            <p className="kicker kicker-light">Why choose us</p>
            <h2>Commercial service without the runaround.</h2>
          </div>
          <div className="reason-grid">
            {reasons.map(([title, copy], index) => (
              <article className="reason-card reveal" style={{ "--delay": `${index * 85}ms` } as React.CSSProperties} key={title}>
                <span className="reason-number">0{index + 1}</span>
                <span className="reason-icon">+</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section area-section" id="service-area">
        <div className="area-panel reveal">
          <div className="area-copy">
            <p className="kicker">Central Florida service area</p>
            <h2>Local commercial repair across Greater Orlando.</h2>
            <p>Serving Greater Orlando, Kissimmee, Davenport, and surrounding Central Florida commercial areas. Call with your location and equipment details to confirm current availability.</p>
            <div className="area-pills"><span>Orlando</span><span>Kissimmee</span><span>Davenport</span><span>Central Florida</span></div>
            <a className="button button-red compact-button" href={phoneHref}>Check availability <span>→</span></a>
          </div>
          <div className="area-map" aria-label="Service area map graphic for Orlando, Kissimmee, and Davenport">
            <span className="route route-one" /><span className="route route-two" /><span className="route route-three" />
            <span className="map-ring ring-one" /><span className="map-ring ring-two" /><span className="map-ring ring-three" />
            <span className="map-label orlando"><b />Orlando</span>
            <span className="map-label kissimmee"><b />Kissimmee</span>
            <span className="map-label davenport"><b />Davenport</span>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="faq-heading reveal">
          <p className="kicker">Commercial service, made clear</p>
          <h2>Common questions before you book.</h2>
          <p>For the fastest answer about your exact equipment, call us directly.</p>
        </div>
        <div className="faq-list reveal">
          {faqs.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="resources-section" id="blog">
        <div className="section">
          <div className="section-heading resources-heading reveal">
            <div>
              <p className="kicker">Commercial repair resources</p>
              <h2>Useful answers for Orlando commercial equipment owners.</h2>
            </div>
            <div>
              <p>Practical guides built around the questions restaurant, hospitality, and facility operators ask before scheduling service.</p>
              <a className="resources-all-link" href="/blog">View all repair guides <span>→</span></a>
            </div>
          </div>
          <div className="resource-grid">
            {blogPosts.map((post, index) => (
              <article className="resource-card reveal" style={{ "--delay": `${index * 85}ms` } as React.CSSProperties} key={post.slug}>
                <a className="resource-image" href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>
                  <img src={post.image} alt={post.alt} loading="lazy" />
                  <span>{post.category}</span>
                </a>
                <div className="resource-body">
                  <p>{post.updated} · {post.readTime}</p>
                  <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
                  <p>{post.excerpt}</p>
                  <a className="resource-link" href={`/blog/${post.slug}`}>Read the guide <span>→</span></a>
                </div>
              </article>
            ))}
          </div>
          <div className="field-note reveal">
            <span>Built for future growth</span>
            <p>New field notes can document the equipment and model, symptoms, diagnosis, repair, result, service area, and an approved price range—without publishing private customer information.</p>
          </div>
        </div>
      </section>

      <section className="booking-section">
        <div className="booking-gears" aria-hidden="true"><span /><span /></div>
        <div className="booking-inner reveal">
          <div>
            <p className="kicker kicker-light">Ready when your business needs us</p>
            <h2>Get critical equipment back in service.</h2>
            <p>Call for the fastest response, or request a commercial service appointment online.</p>
          </div>
          <div className="booking-actions">
            <a className="button button-red" href={phoneHref}>Call {phoneDisplay} <span>→</span></a>
            <a className="button button-green booking-button" href={bookingHref} target="_blank" rel="noopener noreferrer">
              <BookingIcon />
              <span>Book commercial service</span>
            </a>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-inner">
          <div className="footer-brand">
            <a href="#top" aria-label="Return to top"><Logo light /></a>
            <p>Commercial appliance and equipment repair for businesses throughout Greater Orlando and Central Florida.</p>
          </div>
          <div className="footer-column">
            <h3>Contact</h3>
            <a href={phoneHref}>{phoneDisplay}</a>
            <a href={`mailto:${email}`}>{email}</a>
            <a href="/blog">Commercial repair blog</a>
          </div>
          <div className="footer-column">
            <h3>Hours</h3>
            <p>Monday–Saturday</p>
            <p>8:00 AM–6:00 PM</p>
            <small>Evening and weekend service may be available by appointment.</small>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 pro miller appliance repair</span>
          <span>Licensed & insured · Commercial service</span>
        </div>
        <div className="photo-credits">
          Equipment photos include <a href="https://commons.wikimedia.org/wiki/File:Walk-in_cooler_(3894648278).jpg" target="_blank" rel="noopener noreferrer">Walk-in cooler by Dwight Sipler (CC BY 2.0)</a> and <a href="https://commons.wikimedia.org/wiki/File:My%C4%8Dka_pr%C5%AFchoz%C3%AD_profesion%C3%A1ln%C3%AD.jpg" target="_blank" rel="noopener noreferrer">commercial dishwasher by Pohled 111 (CC BY-SA 4.0)</a>.
        </div>
      </footer>

      <a className="mobile-call" href={phoneHref} aria-label={`Call pro miller appliance repair at ${phoneDisplay}`}>
        <span className="mobile-call-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M7.3 3.7 9.5 8 7.8 9.7c1.1 2.3 2.9 4.1 5.2 5.2l1.7-1.7 4.3 2.2v2.8c0 .9-.7 1.6-1.6 1.6C10.1 19.8 4.2 13.9 4.2 6.6 4.2 5.7 5 5 5.8 5h1.5V3.7Z" />
          </svg>
        </span>
        <span className="mobile-call-copy">
          <small>Call now</small>
          <strong>{phoneDisplay}</strong>
        </span>
      </a>
    </main>
  );
}
