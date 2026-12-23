import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { Link } from "react-router-dom";

// Case studies. Put screenshots in public/images/case-studies/
const CASES_LINK = "/case-studies";
const proofs = [
  {
    tag: "Hygiene & Cleaning Services",
    project: "World Hygiene",
    location: "France",
    challenge:"SEO, Content Writing, Link Building",
    result: "+34.1%",
    summary: [
      "Achieved 6.01K impressions, 237 organic clicks and 152 ranked keywords, strengthening organic search visibility and improving online presence in the hygiene and cleaning industry. The website recorded 34.1% estimated organic traffic growth and reached over 2.2K referring domains.",
    ],
    rows: [
      ["Maintenance lave-verre professionnel à Cergy", "#1"],
      ["Fournisseur lave-vaisselle professionnel à Argenteuil", "#1"],
      ["Réparation de lave-vaisselle et de lave-verres professionnels", "#5"],
    ],
    stats: [
      ["+34.1%", "Estimated Organic Traffic Growth"],
      ["6.01K", "Google Search Impressions"],
    ],
    image: "/images/case-studies/world-hygiene-seo-img.webp",
  },
  {
    tag: "Pest Control Services",
    project: "France Solutions Nuisibles",
    location: "France",
    challenge:
      "SEO, Content Writing, Link Building",
    result: "+34.1%",
    summary: [
      "Achieved 17.7K impressions, 257 organic clicks and 152 ranked keywords, strengthening organic search visibility and improving online presence in the pest control industry. The website recorded 34.1% estimated organic traffic growth and increased its referring domains from approximately 14 to 71, demonstrating significant backlink profile growth.",
    ],
    rows: [
      ["Punaises de lit argenteuil", "#3"],
      ["Deratisation argenteuil", "#5"],
      ["Désinsectisation cafard combien de temps", "#5"],
    ],
    stats: [
      ["+34.1%", "Estimated Organic Traffic Growth"],
      ["82.8%", "Organic Bounce Rate"],
    ],
    image: "/images/case-studies/francesolution-seo-img.webp",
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


const FranceProof = () => {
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

export default FranceProof