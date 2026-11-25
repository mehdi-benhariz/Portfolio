import React from "react";
import Reveal from "../components/Reveal";
import { auditOffer } from "../portfolio";
import { useLanguage } from "../i18n/LanguageContext";

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
);

const Offer = () => {
  const { t } = useLanguage();

  return (
    <section className="cine-section" id="offer" aria-labelledby="offer-title">
      <div className="cine-container">
        <Reveal>
          <article className="cine-premium cine-sheen offer-card">
            <div className="offer-card-inner">
              <div className="offer-copy">
                <p className="cine-eyebrow">{t.offer.eyebrow}</p>
                <h2 id="offer-title" className="cine-display cine-silver offer-title">
                  {t.offer.title}
                </h2>
                <p className="offer-lead">{t.offer.lead}</p>
                <ul className="offer-meta" aria-label={t.offer.metaLabel}>
                  {t.offer.meta.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="offer-ctas">
                  <a
                    className="cine-btn-accent"
                    href={auditOffer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.offer.ctaPrimary}
                    <ArrowIcon />
                  </a>
                  <a
                    className="cine-btn-dark"
                    href={auditOffer.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.offer.ctaPdf}
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
};

export default Offer;