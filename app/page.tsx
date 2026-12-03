const impactStats = [
  { value: "11+", label: "Years of Impact" },
  { value: "20+", label: "Centres Across India" },
  { value: "1.17+ Crore", label: "Meals Served" },
  { value: "2,300+", label: "Children Educated" },
  { value: "380+", label: "Senior Citizens Supported" },
];

const focusAreas = [
  {
    title: "Education",
    programmes: "Street to School · Sponsor a Childhood",
    description:
      "Helping children access education and build a stronger foundation for their future.",
  },
  {
    title: "Nutrition",
    programmes: "Daily Meals Programme · WB Rasoi",
    description:
      "Working to improve access to nutritious meals for people facing food insecurity.",
  },
  {
    title: "Elderly Care",
    programmes: "Mann Ka Tilak",
    description:
      "Supporting senior citizens with care, dignity and a safe place to live.",
  },
  {
    title: "Skill Development",
    programmes: "Sahas",
    description:
      "Helping women develop practical skills and work towards financial independence.",
  },
  {
    title: "Emergency Relief",
    programmes: "Winter Relief · Emergency Aid",
    description:
      "Providing essential supplies and support during difficult situations.",
  },
];

const partnerBenefits = [
  "Impact assessment and quarterly reports",
  "Beneficiary data tracking and monitoring",
  "Fund utilisation certificates and donation receipts",
  "Photographic and video documentation",
  "Site visits and employee volunteering opportunities",
  "Compliance and financial accountability documents",
];

const contactFeatures = [
  {
    number: "01",
    title: "Purpose-driven projects",
    description: "CSR initiatives aligned with community needs.",
  },
  {
    number: "02",
    title: "Transparent implementation",
    description: "Responsible execution and regular reporting.",
  },
  {
    number: "03",
    title: "Measurable social impact",
    description: "Creating meaningful and lasting change.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <header className="site-header">
        <a href="#home" className="brand">
          Wishes <span>&amp; Blessings</span>
        </a>

        <nav className="nav-links">
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#focus" className="nav-link">
            CSR Focus Areas
          </a>
          <a href="#impact" className="nav-link">
            Our Impact
          </a>
          <a href="#contact" className="nav-cta">
            Partner With Us
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">CORPORATE SOCIAL RESPONSIBILITY</p>

          <h1>Impact That Matters. Partnerships That Last.</h1>

          <p className="hero-description">
            Partner with Wishes and Blessings to create sustainable, transparent
            and scalable social impact across India.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="button button-primary">
              Partner With Us
            </a>

            <a
              href="https://wishesandblessings.net/"
              className="button button-secondary"
              target="_blank"
              rel="noreferrer"
            >
              Visit Our Website
            </a>
          </div>
        </div>

        <div className="hero-note">
          <span>Building stronger communities</span>
          <strong>Through meaningful partnerships</strong>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="stats-section" id="impact">
        <div className="section-heading">
          <p className="eyebrow">OUR IMPACT</p>
          <h2>Real work. Meaningful change.</h2>
        </div>

        <div className="stats-grid">
          {impactStats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about-section section-wrap" id="about">
        <div>
          <p className="eyebrow">ABOUT WISHES AND BLESSINGS</p>
          <h2>Working together for a better tomorrow.</h2>
        </div>

        <div className="about-copy">
          <p>
            Founded in 2014 by Dr. Geetanjali Chopra, Wishes and Blessings is a
            registered NGO working in education, nutrition, elderly care, skill
            development and emergency relief.
          </p>

          <p>
            With its headquarters in New Delhi and programmes across India, the
            organisation works with communities, donors and corporate partners
            to create opportunities and support people in need.
          </p>

          <div className="trust-points">
            <span>Transparent</span>
            <span>Accountable</span>
            <span>CSR Compliant</span>
            <span>Pan-India Reach</span>
          </div>
        </div>
      </section>

      {/* CSR Focus Areas */}
      <section className="focus-section section-wrap" id="focus">
        <div className="section-heading">
          <p className="eyebrow">OUR CSR FOCUS AREAS</p>
          <h2>Choose a cause. Create an impact.</h2>
          <p>
            Explore the areas where your organisation can make a meaningful
            contribution.
          </p>
        </div>

        <div className="focus-grid">
          {focusAreas.map((area, index) => (
            <article className="focus-card" key={area.title}>
              <span className="card-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{area.title}</h3>
              <p className="programme-name">{area.programmes}</p>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Partner Benefits */}
      <section className="partner-section section-wrap">
        <div className="partner-intro">
          <p className="eyebrow">WHY PARTNER WITH US</p>
          <h2>Clear reporting. Responsible use of resources.</h2>

          <p>
            We work with corporate partners to plan initiatives, track progress
            and share information about the work being carried out.
          </p>

          <a href="#contact" className="text-link">
            Discuss a partnership →
          </a>
        </div>

        <ul className="benefits-list">
          {partnerBenefits.map((benefit) => (
            <li key={benefit}>
              <span aria-hidden="true">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </section>

      {/* Custom CSR */}
      <section className="custom-section">
        <div className="custom-content">
          <p className="eyebrow">CUSTOMISED CSR PROJECTS</p>

          <h2>Have a project in mind?</h2>

          <p>
            From understanding community needs to implementing meaningful
            initiatives, let's create a CSR project that makes a difference.
          </p>

          <a href="#contact" className="button button-light">
            Let's Discuss Your Project <span>→</span>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="contact-container">
          {/* Left Column */}
          <div className="contact-left">
            <span className="contact-tag">CORPORATE CSR PARTNERSHIPS</span>

            <h2>
              Turn Your CSR Vision
              <span>Into Lasting Impact.</span>
            </h2>

            <p className="contact-description">
              Looking for a trusted CSR implementation partner in India? Partner
              with Wishes and Blessings to create measurable social impact
              through education, nutrition, elderly care, skill development and
              emergency relief.
            </p>

            <div className="contact-actions">
              <a
                href="https://wishesandblessings.net/"
                target="_blank"
                rel="noreferrer"
                className="contact-primary-btn"
              >
                Discuss a CSR Partnership <span>→</span>
              </a>

              <a href="#focus" className="contact-secondary-btn">
                Explore Our Programmes
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="contact-right">
            <span className="contact-card-label">LET'S CREATE CHANGE</span>

            <h3>Make your CSR investment count.</h3>

            <p className="contact-card-description">
              From planning and implementation to monitoring and impact
              reporting, let's work together for stronger communities.
            </p>

            <div className="contact-features">
              {contactFeatures.map((feature) => (
                <div className="contact-feature" key={feature.number}>
                  <span className="feature-number">{feature.number}</span>

                  <div>
                    <strong>{feature.title}</strong>
                    <small>{feature.description}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              Wishes <span>&amp; Blessings</span>
            </a>

            <p>Impact That Matters. Partnerships That Last.</p>
          </div>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#focus">CSR Programmes</a>
            <a href="#impact">Our Impact</a>
            <a href="#contact">Partnerships</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Wishes &amp; Blessings. All rights
            reserved.
          </p>

          <a
            href="https://wishesandblessings.net/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Official Website
          </a>
        </div>
      </footer>
    </main>
  );
}
