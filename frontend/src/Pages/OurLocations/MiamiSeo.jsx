import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Footer from "../../Components/Footer";
import Navbar from "../../Components/Navbar";
import "./NycSeo.css";
import "./MiamiSeo.css";
import USAProof from "./USAProof";
import ReviewSlider from "./ReviewSlider";

const Count = ({ to }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v < to ? v + 1 : v)), 120);
    return () => clearInterval(id);
  }, [to]);
  return <>{n}</>;
};

const Section = ({ tone = "white", title, text, children }) => (
  <section className={`nyc-section nyc-${tone}`}>
    <div className="container">
      {title && (
        <header className="nyc-head">
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </header>
      )}
      {children}
    </div>
  </section>
);

const Cards = ({ items, variant = "accent" }) => (
  <div className="row g-4">
    {items.map(([icon, title, text]) => (
      <div className="col-md-6 col-lg-4" key={title}>
        <article className={`nyc-card nyc-card--${variant}`}>
          <i className={`fa-solid ${icon}`} aria-hidden="true" />
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      </div>
    ))}
  </div>
);

const Cta = ({ children }) => (
  <Link to="/contact" className="nyc-btn">
    {children}
  </Link>
);

const CSR = "https://checksiterank.com/";
const ext = { href: CSR, target: "_blank", rel: "noopener noreferrer" };

const tools = [
  ["checksiterank", "CheckSiteRank", "checksiterank.com", true],
  ["ahrefs", "Ahrefs", "ahrefs.com"],
  ["search-console", "Google Search Console", "search.google.com"],
  ["analytics", "Google Analytics", "analytics.google.com"],
  ["business-profile", "Google Business Profile", "business.google.com"],
  ["semrush", "Semrush", "semrush.com"],
];

const Logo = ({ file, name, domain }) => {
  const [stage, setStage] = useState(0);
  if (stage === 0)
    return (
      <img
        src={`/images/tools/${file}.png`}
        alt={name}
        onError={() => setStage(1)}
      />
    );
  if (stage === 1)
    return (
      <span className="nyc-logo-chip">
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=128`}
          alt=""
          onError={() => setStage(2)}
        />
        <b>{name}</b>
      </span>
    );
  return <b className="nyc-logo-name">{name}</b>;
};

const checkTools = [
  ["fa-gauge-high", "Website SEO Audit", "Score your whole site.", "#0d96de"],
  [
    "fa-pen-ruler",
    "On-Page SEO Tools",
    "Titles, headings and content.",
    "#7c5cff",
  ],
  [
    "fa-gears",
    "Technical SEO Tools",
    "Robots, sitemaps and redirects.",
    "#16a085",
  ],
  [
    "fa-stethoscope",
    "Website Diagnostics",
    "Speed, HTTPS and indexability.",
    "#f59e0b",
  ],
  ["fa-chess", "Competitor Analysis", "See where they’re ahead.", "#ef4b6c"],
  [
    "fa-wand-magic-sparkles",
    "AI Recommendations",
    "A plan with every full audit.",
    "#2563eb",
  ],
];

const areas = [
  [
    "Downtown and Brickell",
    "Brickell Key, Edgewater, Wynwood and the Design District",
  ],
  ["Miami Beach", "South Beach, Mid-Beach, North Beach and Surfside"],
  ["Coral Gables and Coconut Grove", "South Miami, Pinecrest and Key Biscayne"],
  ["West and South Miami-Dade", "Doral, Hialeah, Kendall and Westchester"],
];

const deliverables = [
  [
    "fa-magnifying-glass-chart",
    "Keyword map",
    "Searches grouped by service, area and buying intent, separating local and visitor demand.",
  ],
  [
    "fa-map-location-dot",
    "Map profile care",
    "Categories, services, hours and photos kept accurate and current.",
  ],
  [
    "fa-file-pen",
    "Area pages",
    "Original copy for the Miami neighbourhoods you serve.",
  ],
  [
    "fa-star",
    "Review routine",
    "A simple, honest way to ask happy customers for feedback.",
  ],
  [
    "fa-link",
    "Local links",
    "Outreach to relevant Miami and South Florida publications and organisations.",
  ],
  [
    "fa-chart-line",
    "Monthly report",
    "Calls, clicks, rankings and next steps in plain language.",
  ],
];

const services = [
  [
    "Local SEO",
    "fa-location-dot",
    "Get seen when people nearby search.",
    ["Google Business Profile", "Citation clean-up", "Review replies"],
  ],
  [
    "AI search",
    "fa-robot",
    "Make your facts easy for AI tools to read.",
    ["Clear answer content", "Structured data", "Brand consistency"],
  ],
  [
    "Technical SEO",
    "fa-screwdriver-wrench",
    "Remove what stops pages ranking.",
    ["Speed and mobile fixes", "Indexing checks", "Site structure"],
  ],
  [
    "Content",
    "fa-pen-nib",
    "Answer what buyers actually ask.",
    ["Service pages", "Helpful guides", "FAQ sections"],
  ],
  [
    "Ecommerce SEO",
    "fa-cart-shopping",
    "Bring shoppers to your products.",
    ["Category pages", "Product copy", "Shopify fixes"],
  ],
  [
    "Web design",
    "fa-palette",
    "Turn visitors into enquiries.",
    ["Fast layouts", "Clear calls to action", "Lead tracking"],
  ],
];

const steps = [
  ["Audit", "Review your site, profile and rankings."],
  ["Research", "Study searches in your target areas."],
  ["Competitors", "See who ranks now and why."],
  ["Profile", "Tidy up your Google Business Profile."],
  ["On-page", "Improve titles, copy and structure."],
  ["Authority", "Build citations and links."],
  ["AI readiness", "Add clear, structured answers."],
  ["Reporting", "Measure, explain and refine."],
];

// [icon, title, text, Unsplash photo id]
const industries = [
  [
    "fa-umbrella-beach",
    "Hotels and tourism",
    "Reach travellers planning stays, tours and things to do.",
    "1762373828047-daf2a96beabf",
  ],
  [
    "fa-utensils",
    "Restaurants and nightlife",
    "Keep menus, hours and map details easy to find.",
    "1414235077428-338989a2e8c0",
  ],
  [
    "fa-building",
    "Real estate",
    "Show up for listings, condos and relocation questions.",
    "1560518883-ce09059eeffa",
  ],
  [
    "fa-scale-balanced",
    "Law firms",
    "Build trustworthy pages for each practice area.",
    "1589829545856-d10d557cf95f",
  ],
  [
    "fa-tooth",
    "Healthcare and med spas",
    "Reach patients searching by treatment and area.",
    "1606811841689-23dfddce3e95",
  ],
  [
    "fa-house-chimney",
    "Home services",
    "Win urgent searches for AC, roofing and storm repairs.",
    "1581578731548-c64695cc6952",
  ],
];

const reasons = [
  [
    "fa-location-crosshairs",
    "Neighbourhood-level focus",
    "Work is planned around where your customers are.",
  ],
  ["fa-comments", "Plain communication", "You know what we did and why."],
  [
    "fa-clock",
    "Remote support 24x7",
    "We work remotely around the clock, with calls at times that suit you.",
  ],
  [
    "fa-shield-halved",
    "Honest methods",
    "No ranking guarantees and no risky shortcuts.",
  ],
  [
    "fa-puzzle-piece",
    "One joined-up plan",
    "Maps, website and AI search work together.",
  ],
  [
    "fa-user-check",
    "Your approval first",
    "You review priorities before we act.",
  ],
];

const faqs = [
  [
    "What does a Miami SEO company do?",
    "It helps your business appear in search results and maps when locals and visitors look for what you sell.",
  ],
  [
    "How long before I see results?",
    "It varies with competition and your starting point. Judge progress over several months.",
  ],
  ["Do you guarantee page one?", "No. Nobody controls Google’s rankings."],
  [
    "Do you work remotely?",
    "Yes. We work remotely 24x7 and schedule calls at times that suit you, including Eastern Time.",
  ],
  [
    "Do you cover Miami Beach and Coral Gables?",
    "Yes. We can plan pages and map profiles for Miami, Miami Beach, Coral Gables, Doral and nearby areas together.",
  ],
  [
    "Can you target Spanish-language searches?",
    "Yes. We can research English and Spanish searches separately and plan pages for each.",
  ],
  [
    "Can you work with my developer?",
    "Yes. We can share clear tasks with your developer or make agreed changes.",
  ],
  [
    "What do you need to start?",
    "Your website, your service areas, your goals and access to your Google tools.",
  ],
];

const badges = [
  ["fa-google", "Google Reviews", "https://share.google/3PSrAvfwbgBZ4uZE6"],
  ["fa-square-upwork", "Upwork", "https://www.upwork.com/freelancers/anjnakumari"],
  ["fa-linkedin", "LinkedIn", "https://www.linkedin.com/company/www.whitehatseo.in/"],
];

const img = (id, w = 700) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const HERO_IMG = "/images/locations/miami-seo-banner.webp";

const MiamiSeo = () => (
  <>
    <Helmet>
      <title>Miami SEO Services | WhitehatSEO</title>
      <meta
        name="description"
        content="Local SEO, Maps and AI search support for Miami and Miami-Dade businesses."
      />
      <link rel="canonical" href="https://whitehatseo.in/our-locations/miami" />
    </Helmet>
    <div className="nyc-page">
      <Navbar />
      <main>
        <section className="nyc-hero nyc-dark miami-hero" style={{ "--hero-img": `url(${HERO_IMG})` }}>
          <div className="container">
            <h1>Miami SEO that gets you chosen nearby</h1>
            <p>
              Show up on Google, Maps and AI answers when locals and visitors
              are ready to call, book or buy.
            </p>
            <ul>
              {[
                "Maps and local SEO",
                "AI search readiness",
                "Neighbourhood-focused content",
              ].map((x) => (
                <li key={x}>
                  <i className="fa-solid fa-check" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="nyc-badges">
              {badges.map(([i, n, url]) => (
                <div key={n} style={{ position: "relative" }}>
                  <i className={`fa-brands ${i}`} />
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stretched-link text-reset text-decoration-none"
                  >
                    {n}
                  </a>
                </div>
              ))}
            </div>
            <a {...ext} className="nyc-btn">
              Get your free site audit
            </a>
            <div className="nyc-stats">
              {[
                [4, "Area clusters covered"],
                [6, "Core services"],
                [8, "Step process"],
              ].map(([n, l]) => (
                <div className="nyc-stat" key={l}>
                  <strong>
                    <Count to={n} />
                  </strong>
                  <span>{l}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Section
          tone="tint"
          title="Tools behind our local SEO work"
          text="Trusted platforms we use to research, track and improve local visibility."
        >
          <Swiper
            className="nyc-logos-swiper"
            modules={[Autoplay]}
            loop
            autoplay={{ delay: 1800, disableOnInteraction: false }}
            spaceBetween={18}
            slidesPerView={2}
            breakpoints={{
              576: { slidesPerView: 3 },
              992: { slidesPerView: 5 },
            }}
          >
            {tools.map(([file, name, domain, featured]) => (
              <SwiperSlide key={name}>
                <div
                  className={`nyc-logo${featured ? " nyc-logo--featured" : ""}`}
                >
                  {featured && <span className="nyc-logo-badge">Our tool</span>}
                  <Logo file={file} name={name} domain={domain} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </Section>

        <Section>
          <div className="row g-5 align-items-center">
            <div className="col-lg-5">
              <div className="miami-image-wrap">
                <img
                  className="nyc-image"
                  src="/images/locations/miami-inner-img.webp"
                  alt="Miami high-rise skyline under a blue sky"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </div>
            <div className="col-lg-7">
              <h2>Your next customer could be a local or a visitor</h2>
              <p>
                Searches in Brickell differ from searches in South Beach or
                Doral. We focus your pages and map profile on the areas and
                people you can realistically serve.
              </p>
              <div className="nyc-areas">
                {areas.map(([a, t]) => (
                  <div key={a}>
                    <strong>{a}</strong>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        <Section
          tone="dark"
          title="What does an SEO partner do for a Miami business?"
          text="We find what your buyers search, fix what holds your website back, strengthen your map listing and build content that earns trust. Then we show you what changed."
        >
          <div className="text-center">
            <Cta>Talk to our Miami strategist</Cta>
          </div>
        </Section>

        <Section tone="tint">
          <header className="nyc-head">
            <span className="nyc-eyebrow">20 Free SEO Tools</span>
            <h2>Explore Our Free SEO Tools with CheckSiteRank</h2>
            <p>
              Everything you need for SEO in one place. Analyse, diagnose and
              optimise your website with our complete suite of SEO tools.
            </p>
          </header>
          <div className="row g-4">
            {checkTools.map(([icon, title, text, color]) => (
              <div className="col-md-6 col-lg-4" key={title}>
                <a
                  {...ext}
                  className="nyc-card nyc-card--tool"
                  style={{ "--c": color }}
                >
                  <i className={`fa-solid ${icon}`} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <em className="fa-solid fa-arrow-right" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <a {...ext} className="nyc-btn">
              Try the free tools
            </a>
          </div>
        </Section>

        <Section
          title="What you get from us"
          text="Practical work you can see and check."
        >
          <Cards items={deliverables} />
        </Section>

        <Section
          tone="tint"
          title="Our Miami SEO services"
          text="Start with one or combine them."
        >
          <div className="row g-4">
            {services.map(([t, icon, x, list]) => (
              <div className="col-md-6 col-lg-4" key={t}>
                <article className="nyc-card nyc-card--service">
                  <div className="nyc-service-top">
                    <i className={`fa-solid ${icon}`} aria-hidden="true" />
                    <h3>{t}</h3>
                  </div>
                  <p>{x}</p>
                  <ul>
                    {list.map((l) => (
                      <li key={l}>
                        <i className="fa-solid fa-circle-check" />
                        {l}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            ))}
          </div>
        </Section>

        <Section tone="dark" title="Our eight-step Miami process">
          <ol className="nyc-steps">
            {steps.map(([t, x]) => (
              <li key={t}>
                <h3>{t}</h3>
                <p>{x}</p>
              </li>
            ))}
          </ol>
        </Section>

        <section className="nyc-proof">
          <div className="container">
            <header className="nyc-proof-head">
              <h2>
                Miami SEO That Delivers{" "}
                <span className="nyc-grad">Measurable Results</span>
              </h2>
              <p>
                Our campaigns are judged on rankings, form leads and revenue,
                not vanity metrics. Here are results from competitive markets.
              </p>
            </header>

            <USAProof />
          </div>
        </section>

        <Section title="Miami industries we help">
          <div className="row g-4">
            {industries.map(([icon, t, x, photo]) => (
              <div className="col-md-6 col-lg-4" key={t}>
                <article className="nyc-photo">
                  <img src={img(photo)} alt={t} loading="lazy" />
                  <div className="nyc-photo-body">
                    <i className={`fa-solid ${icon}`} aria-hidden="true" />
                    <h3>{t}</h3>
                    <p>{x}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </Section>

        <ReviewSlider/>

        <Section tone="dark" title="Why work with WhitehatSEO">
          <Cards items={reasons} variant="glass" />
        </Section>

        <Section tone="tint" title="Frequently asked questions">
          <div className="row g-3 align-items-start nyc-faq">
            {faqs.map(([q, a], i) => (
              <div className="col-lg-6" key={q}>
                <details name="nyc-faq" open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <div className="nyc-banner nyc-dark nyc-cta">
            <div>
              <h2>Ready to win more Miami customers?</h2>
              <p>
                Tell us about your business and we’ll suggest where to start.
              </p>
            </div>
            <div className="nyc-actions">
              <Cta>Get my free review</Cta>
              <a {...ext} className="nyc-btn nyc-btn--ghost">
                Run a free site check
              </a>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  </>
);

export default MiamiSeo;
