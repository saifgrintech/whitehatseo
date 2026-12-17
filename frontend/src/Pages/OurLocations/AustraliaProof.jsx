import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

// Case studies. Put screenshots in public/images/case-studies/
const CASES_LINK = "/case-studies";
const proofs = [
  {
    tag: "Cleaning Services",
    project: "Boost Cleaning Melbourne",
    location: "Melbourne, Australia",
    challenge:"Local SEO, Content Writing, Link Building",
    result: "+17.07%",
    summary: [
      "Achieved 165K impressions, 1.12K clicks and 220 ranked keywords, strengthening organic search visibility and establishing prominent rankings for competitive cleaning service keywords in Melbourne.",
    ],
    rows: [
      ["Commercial Cleaning Southbank", "#1"],
      ["Carpet and Flea Treatment Melbourne", "#1"],
      ["Exit Cleaners Melbourne", "#4"],
    ],
    stats: [
      ["+17.07%", "Estimated Organic Traffic Growth"],
      ["165K", "Total Impressions"],
    ],
    image: "/images/case-studies/boost-cleaning-melbourne.webp",
  },
  {
    tag: "Bond Cleaning Services",
    project: "Premium Bond Clean",
    location: "Melbourne, Australia",
    challenge:
      "Local SEO, Content Writing, Link Building",
    result: "+50.79%",
    summary: [
      "203K impressions, 1.2K clicks, and 337 organic keywords ranked.This contributed to improved organic search visibility, stronger keyword rankings and increased estimated organic traffic.",
    ],
    rows: [
      ["Bond Clean", "#1"],
      ["Professional Bond Cleaner", "2"],
      ["Restaurant Cleaning Service", "#5"],
    ],
    stats: [
      ["+50.79%", "Estimated Organic Traffic Growth"],
      ["41.09%", "Organic Bounce Rate"],
    ],
    image: "/images/case-studies/premium-bond-clean.webp",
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


const AustraliaProof = () => {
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

export default AustraliaProof