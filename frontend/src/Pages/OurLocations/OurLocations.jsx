import React, { useEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Footer from "../../Components/Footer";
import Navbar from "../../Components/Navbar";
import "./OurLocations.css";


const regions = [
  {
    id: "usa",
    label: "USA",
    intro: "Neighbourhood-level plans for six major US markets.",
    cities: [
      {
        name: "New York City",
        short: "NYC",
        to: "/our-locations/new-york",
        text: "Borough-by-borough planning so nearby searchers find the right location.",
        areas: ["Manhattan", "Brooklyn", "Queens", "The Bronx", "Staten Island"],
        links: ["AI search", "Dental SEO", "Shopify SEO", "Link building"],
      },
      {
        name: "Seattle",
        short: "Seattle",
        to: "/our-locations/seattle",
        text: "Search plans for software, healthcare and home service firms.",
        areas: ["Downtown", "South Lake Union", "Ballard", "The Eastside"],
      },
      {
        name: "Las Vegas",
        short: "Las Vegas",
        to: "/our-locations/las-vegas",
        text: "Reach the people who live there and the people visiting.",
        areas: ["The Strip", "Summerlin", "Henderson", "The wider Valley"],
      },
      {
        name: "Miami",
        short: "Miami",
        to: "/our-locations/miami",
        text: "Content planned for both English and Spanish searches.",
        areas: ["Brickell", "Coral Gables", "Miami Beach", "Doral"],
      },
      {
        name: "Dallas-Fort Worth",
        short: "Dallas",
        to: "/our-locations/dallas",
        text: "Map visibility suburb by suburb across the Metroplex.",
        areas: ["Uptown", "Plano", "Frisco", "Irving", "Fort Worth"],
      },
      {
        name: "Chicago",
        short: "Chicago",
        to: "/our-locations/chicago",
        text: "Neighbourhood targeting for legal, health and manufacturing businesses.",
        areas: ["The Loop", "Lincoln Park", "Naperville", "Chicagoland"],
      },
    ],
  },
  {
    id: "australia",
    label: "Australia",
    intro: "Suburb-level planning so local customers can find you in each city you serve.",
    overview: { label: "View Australia SEO overview", to: "/our-locations/australia" },
    cities: [
      {
        name: "Sydney",
        short: "Sydney",
        to: "/our-locations/sydney",
        text: "Visibility across the harbour city, from the CBD to the western suburbs.",
        areas: ["CBD", "Parramatta", "Bondi", "North Shore"],
      },
      {
        name: "Melbourne",
        short: "Melbourne",
        to: "/our-locations/melbourne",
        text: "Local search plans for service businesses across inner and outer suburbs.",
        areas: ["CBD", "Southbank", "St Kilda", "Richmond"],
      },
      {
        name: "Brisbane",
        short: "Brisbane",
        to: "/our-locations/brisbane",
        text: "Map and website support for businesses serving the river city and beyond.",
        areas: ["CBD", "South Bank", "Fortitude Valley", "Indooroopilly"],
      },
      {
        name: "Perth",
        short: "Perth",
        to: "/our-locations/perth",
        text: "Reach customers across Western Australia’s largest metro area.",
        areas: ["CBD", "Fremantle", "Subiaco", "Joondalup"],
      },
      {
        name: "Adelaide",
        short: "Adelaide",
        to: "/our-locations/adelaide",
        text: "Local SEO for businesses serving Adelaide and its surrounding suburbs.",
        areas: ["CBD", "Glenelg", "Norwood", "Mawson Lakes"],
      },
    ],
  },
  {
    id: "france",
    label: "France",
    intro: "Content and map visibility planned for French-language searches.",
    cities: [
      {
        name: "Paris",
        short: "Paris",
        to: "/our-locations/paris",
        text: "Arrondissement-level planning for French and English-speaking searchers.",
        areas: ["Le Marais", "La Défense", "Montmartre", "Saint-Germain"],
      },
      {
        name: "Lyon",
        short: "Lyon",
        to: "/our-locations/lyon",
        text: "Local visibility for professional services, health and trade businesses.",
        areas: ["Presqu’île", "Part-Dieu", "Vieux Lyon", "Villeurbanne"],
      },
      {
        name: "Marseille",
        short: "Marseille",
        to: "/our-locations/marseille",
        text: "Search plans for the port city’s service, tourism and hospitality firms.",
        areas: ["Vieux-Port", "Le Panier", "Prado", "La Joliette"],
      },
      {
        name: "Toulouse",
        short: "Toulouse",
        to: "/our-locations/toulouse",
        text: "Support for tech, aerospace-linked and local service businesses.",
        areas: ["Capitole", "Saint-Cyprien", "Blagnac", "Labège"],
      },
      {
        name: "Nice",
        short: "Nice",
        to: "/our-locations/nice",
        text: "Seasonal search demand handled for Riviera hospitality and property.",
        areas: ["Vieux Nice", "Promenade des Anglais", "Cimiez", "Antibes"],
      },
      {
        name: "Bordeaux",
        short: "Bordeaux",
        to: "/our-locations/bordeaux",
        text: "Local SEO for wine, retail, hospitality and professional firms.",
        areas: ["Chartrons", "Saint-Pierre", "Mérignac", "Pessac"],
      },
    ],
  },
//   {
//     id: "india",
//     label: "India",
//     intro: "We support brands across the country, remotely.",
//     cities: [
//       {
//         name: "Delhi NCR",
//         short: "Delhi NCR",
//         to: "/our-locations/delhi-ncr",
//         text: "Local and national search plans for the capital region’s businesses.",
//         areas: ["Delhi", "Gurugram", "Noida", "Ghaziabad"],
//       },
//       {
//         name: "Chandigarh",
//         short: "Chandigarh",
//         to: "/our-locations/chandigarh",
//         text: "Map visibility and content for clinics, schools, retailers and service firms.",
//         areas: ["Sector 17", "Sector 34", "Industrial Area", "Zirakpur"],
//       },
//       {
//         name: "Panchkula",
//         short: "Panchkula",
//         to: "/our-locations/panchkula",
//         text: "Search support for growing businesses across the tricity region.",
//         areas: ["Sector 5", "Sector 20", "Sector 11", "Pinjore"],
//       },
//     ],
//   },
];

const points = [
  "Google Business Profile set-up and care",
  "Pages written around the areas you serve",
  "Preparation for AI-powered search answers",
  "Plain-language reporting you can act on",
];

const totalCities = regions.reduce((n, r) => n + r.cities.length, 0);
const totalAreas = regions.reduce(
  (n, r) => n + r.cities.reduce((m, c) => m + c.areas.length, 0),
  0
);

// Counts from 0 to the value the first time it scrolls into view.
export const CountUp = ({ value, duration = 1500 }) => {
  const target = parseInt(value, 10);
  const suffix = value.replace(/\d/g, "");
  const ref = useRef(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setCount(target);
      return undefined;
    }

    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let start;
        const tick = (time) => {
          if (start === undefined) start = time;
          const progress = Math.min((time - start) / duration, 1);
          setCount(Math.round(target * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(ref.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const OurLocations = () => {
  const [active, setActive] = useState(regions[0].id);
  const region = regions.find((r) => r.id === active);

  const onTabKey = (e, index) => {
    let next = index;
    if (e.key === "ArrowRight") next = (index + 1) % regions.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + regions.length) % regions.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = regions.length - 1;
    else return;
    e.preventDefault();
    setActive(regions[next].id);
    const el = document.getElementById(`loc-tab-${regions[next].id}`);
    if (el) el.focus();
  };

  return (
    <>
      <Helmet>
        <title>Cities We Serve in the US, Australia, France and India | WhitehatSEO</title>
        <meta name="description" content="Local SEO from WhitehatSEO for businesses in the USA, Australia, France and India, including New York City, Sydney, Paris and Delhi NCR." />
        <meta property="og:title" content="Cities We Serve | WhitehatSEO" />
        <meta property="og:description" content="Local SEO for businesses across the US, Australia, France and India." />
        <link rel="canonical" href="https://whitehatseo.in/our-locations" />
      </Helmet>

      <div className="our-locations-page">
        <Navbar />
        <main>
          <section className="loc-hero">
            <div className="container loc-hero__center">
              <div>
                <h1>Local search that puts your business on the map, across the US, Australia, France and India</h1>
                <p>
                  Whether your customers are in Chicago or Chandigarh, we shape your
                  search presence around the streets, suburbs and services that matter to them. We work remotely 24x7, so your project keeps moving.
                </p>
                <ul className="loc-points">
                  {points.map((p) => (
                    <li key={p}><i className="fa-solid fa-check" aria-hidden="true" />{p}</li>
                  ))}
                </ul>
                <div className="loc-actions">
                  <Link to="/contact" className="loc-btn">Book a free consultation</Link>
                </div>
              </div>
            </div>
          </section>

          <section className="loc-stats" aria-label="At a glance">
            <div className="container">
              <dl>
                {[
                  ["fa-location-dot", String(totalCities), "Markets covered"],
                  ["fa-earth-americas", String(regions.length), "Countries served"],
                  ["fa-map-location-dot", String(totalAreas), "Local areas named below"],
                  ["fa-list-check", "4", "Core areas of support"],
                ].map(([icon, value, label]) => (
                  <div key={label}>
                    <i className={`fa-solid ${icon}`} aria-hidden="true" />
                    <dt><CountUp value={value} /></dt>
                    <dd>{label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="loc-markets">
            <div className="container">
              <header className="loc-heading">
                <h2>Where we help businesses get found</h2>
                <p>People search differently in every city, so each plan starts with local neighbourhoods, industries and language.</p>
              </header>

              <div className="loc-tabs" role="tablist" aria-label="Choose a country">
                {regions.map((r, i) => (
                  <button
                    key={r.id}
                    id={`loc-tab-${r.id}`}
                    type="button"
                    role="tab"
                    className="loc-tab"
                    aria-selected={active === r.id}
                    aria-controls={`loc-panel-${r.id}`}
                    tabIndex={active === r.id ? 0 : -1}
                    onClick={() => setActive(r.id)}
                    onKeyDown={(e) => onTabKey(e, i)}
                  >
                    {r.label}
                    <span>{r.cities.length}</span>
                  </button>
                ))}
              </div>

              <div
                key={region.id}
                id={`loc-panel-${region.id}`}
                role="tabpanel"
                aria-labelledby={`loc-tab-${region.id}`}
                className="loc-panel"
              >
                <p className="loc-panel__intro">{region.intro}</p>
                <div className="row g-4 justify-content-center">
                  {region.cities.map((m) => (
                    <div className="col-md-6 col-lg-4" key={m.name}>
                      <article className="loc-card loc-card--city">
                        <div className="loc-card__head">
                          <i className="fa-solid fa-location-dot" aria-hidden="true" />
                          <h3>SEO in {m.name}</h3>
                        </div>
                        <p>{m.text}</p>
                        <ul className="loc-areas" aria-label={`Areas in ${m.short}`}>
                          {m.areas.map((a) => <li key={a}>{a}</li>)}
                        </ul>
                        {m.links && (
                          <p className="loc-card__links">
                            <strong>Popular in {m.short}:</strong>
                            {m.links.map((l) => <Link key={l} to="/services">{l}</Link>)}
                          </p>
                        )}
                        <Link to={m.to} className="loc-btn loc-btn--small loc-card__go">
                          Explore {m.short} SEO
                          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                        </Link>
                      </article>
                    </div>
                  ))}
                </div>
                {/* {region.overview && (
                  <p className="loc-overview">
                    <Link to={region.overview.to}>
                      {region.overview.label}
                      <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                    </Link>
                  </p>
                )} */}
              </div>
            </div>
          </section>

          <section className="loc-cta">
            <div className="container">
              <div className="loc-cta__box">
                <div>
                  <h2>Which city should you start with?</h2>
                  <p>Share where you operate. We’ll review how you appear today and suggest the first improvements to make.</p>
                </div>
                <Link to="/contact" className="loc-btn loc-btn--light">Check my local visibility</Link>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default OurLocations;