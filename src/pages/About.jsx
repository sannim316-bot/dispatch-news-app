import { useNavigate } from "react-router-dom";

function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

// Edit CONTACT_EMAIL below to your real address before rebuilding.
const CONTACT_EMAIL = "sannim316@gmail.com";
const PRIVACY_URL = "https://dispatch-news-app.vercel.app/privacy-policy.html";

export default function About() {
  const navigate = useNavigate();

  return (
    <>
      <div className="detail-header">
        <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Back">
          <BackIcon />
        </button>
      </div>
      <div className="detail-body">
        <h1 className="detail-body__title">About Dispatch</h1>
        <p className="detail-body__desc" style={{ marginBottom: 24 }}>
          Dispatch is a news reader that gathers current headlines from
          established publishers — including BBC News and TechCrunch — and
          links out to the original article for full stories. Dispatch does
          not write or publish news itself; every story links back to its
          original publisher, credited by name on each article.
        </p>

        <h2 style={{ fontFamily: "Newsreader, serif", fontSize: 20, marginBottom: 8 }}>
          Contact
        </h2>
        <p className="detail-body__desc">
          Questions, feedback, or a correction to report:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--accent)" }}>
            {CONTACT_EMAIL}
          </a>
        </p>

        <h2 style={{ fontFamily: "Newsreader, serif", fontSize: 20, margin: "24px 0 8px" }}>
          Publisher
        </h2>
        <p className="detail-body__desc">JayTechLab</p>

        <a className="detail-body__link" href={PRIVACY_URL} target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </a>
      </div>
    </>
  );
}
