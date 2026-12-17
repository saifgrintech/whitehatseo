import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Footer from "../../Components/Footer";
import Navbar from "../../Components/Navbar";
import "./OurLocations.css";
import "./AustraliaLocations.css";
import { CountUp } from "./OurLocations";

// Point each "to" at a city page once it exists.
const markets = [
  { name: "Sydney", to: "/services/local-seo",
    text: "Sydney CBD, Parramatta, North Sydney and Bondi. Separate targeting for city, harbourside and western suburbs customers." },
  { name: "Melbourne", to: "/services/local-seo",
    text: "Melbourne CBD, Southbank, Richmond and St Kilda. Suburb-focused pages for retail, hospitality and professional services." },
  { name: "Brisbane", to: "/services/local-seo",
    text: "Brisbane CBD, Fortitude Valley, South Bank and Chermside. Local search plans for trades, health and home services." },
  { name: "Perth", to: "/services/local-seo",
    text: "Perth CBD, Fremantle, Subiaco and Joondalup. Map visibility from the coast to the northern suburbs." },
  { name: "Adelaide", to: "/services/local-seo",
    text: "Adelaide CBD, Glenelg, Norwood and Port Adelaide. Practical local SEO for independent and growing businesses." },
  { name: "Canberra", to: "/services/local-seo",
    text: "Civic, Belconnen, Woden and Tuggeranong. Clear local signals for service providers across the capital." },
];

const points = [
  "Google Business Profile set-up and care",
  "Pages written around the areas you serve",
  "Preparation for AI-powered search answers",
  "Plain-language reporting you can act on",
];

const AustraliaLocations = () => (
  <>
    <Helmet>
      <title>Local SEO in Australia | WhitehatSEO</title>
      <meta name="description" content="Local SEO from WhitehatSEO for businesses in Sydney, Melbourne, Brisbane, Perth, Adelaide and Canberra." />
      <meta property="og:title" content="Local SEO in Australia | WhitehatSEO" />
      <meta property="og:description" content="Local SEO for businesses across Australia." />
      <link rel="canonical" href="https://whitehatseo.in/our-locations/australia" />
    </Helmet>

    <div className="our-locations-page">
      <Navbar />
      <main>
        <section className="loc-hero loc-hero--au">
          <div className="container loc-hero__center">
            <div>
            <h1>Local SEO that helps Australian customers find you first</h1>
            <p>
              From Sydney to Perth, we build your search presence around the suburbs and services that matter to your customers. Our Mohali team works with you remotely.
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
                ["fa-location-dot", "6", "Cities covered"],
                ["fa-earth-americas", "6", "States and territories"],
                ["fa-map-location-dot", "20+", "Local areas named below"],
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
              <h2>Australian cities we help you reach</h2>
              <p>Every city searches in its own way, so each plan starts with the suburbs and industries around you.</p>
            </header>
            <div className="row g-4">
              {markets.map((m) => (
                <div className="col-md-6 col-lg-4" key={m.name}>
                  <article className={"loc-card"}>
                    <div className="loc-card__head">
                      <i className="fa-solid fa-location-dot" aria-hidden="true" />
                      <h3>SEO in {m.name}</h3>
                    </div>
                    <p>{m.text}</p>
                    <Link to={m.to} className="loc-btn loc-btn--small">Explore {m.name} SEO</Link>
                  </article>
                </div>
              ))}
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

export default AustraliaLocations;