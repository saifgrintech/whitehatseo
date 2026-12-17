import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

// Case studies. Put screenshots in public/images/case-studies/
const CASES_LINK = "/case-studies";
const proofs = [
  {
    tag: "Dental Clinic Services",
    project: "Riverplace Periodontics",
    location: "Milwaukie Portland, USA",
    challenge:
      "Local SEO, Content Writing, Link Building",
    result: "+36.5%",
    summary: [
      "Achieved 147K Google Search impressions, 375 organic clicks, and 601 ranked keywords, strengthening organic search visibility for specialized periodontal treatments and local dental services in Portland. Organic search also generated 512 users and 718 sessions, demonstrating strong audience engagement.",
    ],
    rows: [
      ["Is SmoothLase treatment safe", "#1"],
      ["Laser frenectomy in orthodontics", "#2"],
      ["Advanced laser pocket disinfection", "#3"],
    ],
    stats: [
      ["147K", "Estimated Organic Traffic Growth"],
      ["375+", "Google Search Impressions"],
    ],
    image: "/images/case-studies/riverplace.webp",
  },
  {
    tag: "Dental Clinic Services",
    project: "North Tabor Dental",
    location: "North Portland, USA",
    challenge:
      "Local SEO, Content Writing, Link Building",
    result: "+42.9%",
    summary: [
      "The supplied reports show 194K Google Search impressions, 1.19K organic clicks, and over 2.6K referring domains. Organic search generated 536 sessions and 375 engaged sessions, with a strong engagement rate of 69.96%, demonstrating search visibility and audience engagement.",
    ],
    rows: [
      ["Sedation dentistry Orange County", "#1"],
      ["Cosmetic dentist in Portland", "#1"],
      ["Dental veneers clinic", "#3"],
    ],
    stats: [
      ["+1,840%", "Referring Domains Growth"],
      ["194K", "Google Search Impressions"],
    ],
    image: "/images/case-studies/northtabordental.webp",
  },
];

const ProofImage = ({ src, alt }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    onError={(e) => {
      e.currentTarget.style.display = "none";
    }}
  />
);


const USAProof = () => {
  return (
    
      <Swiper
        className="nyc-proof-swiper"
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 6000, disableOnInteraction: true }}
        pagination={{ clickable: true }}
        spaceBetween={24}
      >
        {proofs.map((p) => (
          <SwiperSlide key={p.tag}>
            <div className="nyc-proof-card">
              <div className="nyc-proof-info">
                <span className="nyc-proof-tag">{p.tag}</span>
                <div className="nyc-proof-body">
                  <span className="nyc-proof-pill">
                    <b>Project:</b> {p.project}
                  </span>
                  <div className="nyc-proof-line">
                    <b>Location:</b> {p.location}
                  </div>
                  <div className="nyc-proof-line">
                    <b>Challenge:</b> {p.challenge}
                  </div>
                  <div className="nyc-proof-line">
                    <b>Result:</b>
                  </div>
                  <div className="nyc-proof-result">{p.result}</div>
                  {p.summary.map((t) => (
                    <div className="nyc-proof-line" key={t}>
                      {t}
                    </div>
                  ))}
                  <table className="nyc-proof-table">
                    <thead>
                      <tr>
                        <th>Keyword</th>
                        <th>Ranking</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.rows.map(([k, r]) => (
                        <tr key={k}>
                          <td>{k}</td>
                          <td>{r}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <Link to={CASES_LINK} className="nyc-proof-btn">
                    View More
                  </Link>
                </div>
              </div>
              <div className="nyc-proof-media">
                <ProofImage src={p.image} alt={`${p.tag} results`} />
              </div>
              <div className="nyc-proof-stats">
                {p.stats.map(([n, l]) => (
                  <div key={l}>
                    <strong>{n}</strong>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
  )
}

export default USAProof