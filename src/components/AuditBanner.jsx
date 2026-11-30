import React from "react";
import { auditOffer } from "../portfolio";

const AuditBanner = () => (
  <a
    className="audit-top-banner"
    href={auditOffer.url}
    target="_blank"
    rel="noopener noreferrer"
  >
    For engineering leaders: get your team on one way of working with AI in 7 days. See the AI
    Team Audit →
  </a>
);

export default AuditBanner;