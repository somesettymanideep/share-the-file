import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  Play,
  ShieldCheck,
  Users,
} from "lucide-react";
import SeaProjectShell from "@/components/SeaProjectShell";

import bimHeroWireframe from "@/assets/bim/bim-hero-wireframe.jpg";
import bimMepCutaway from "@/assets/bim/bim-mep-cutaway.jpg";
import bimStructuralModel from "@/assets/bim/bim-structural-model.jpg";
import bim5dBoq from "@/assets/bim/bim-5d-boq.jpg";
import bimScanModel from "@/assets/bim/bim-scan-model.jpg";
import bim4dConstruction from "@/assets/bim/bim-4d-construction.jpg";
import archResidential from "@/assets/Rega-prime-one.png";
import sustainableFacade from "@/assets/infra-three.webp";

const ABOUT_PILLARS = [
  { label: "Better Coordination", icon: Layers },
  { label: "Reduced Design Conflicts", icon: ShieldCheck },
  { label: "Less Rework", icon: Clock },
  { label: "Efficient Project Delivery", icon: Users },
];

const BIM_SERVICES = [
  {
    number: "01",
    title: "Architectural BIM Modeling",
    detail: "LOD 100–400 architectural models, construction documentation, and as-built models.",
    image: archResidential,
    alt: "Architectural BIM building model visualization",
  },
  {
    number: "02",
    title: "Structural BIM Modeling",
    detail: "RCC and steel structural modeling, reinforcement coordination, and shop drawings.",
    image: bimStructuralModel,
    alt: "3D structural steel and concrete framing BIM model",
  },
  {
    number: "03",
    title: "MEP BIM Modeling",
    detail: "HVAC, electrical, plumbing and fire protection modeling with multidisciplinary coordination.",
    image: bimMepCutaway,
    alt: "Color-coded MEP systems BIM coordination model",
  },
  {
    number: "04",
    title: "BIM Coordination & Clash Detection",
    detail: "Identification and resolution of clashes before construction.",
    image: bimHeroWireframe,
    alt: "Multidisciplinary BIM coordination and clash detection model",
  },
  {
    number: "05",
    title: "Quantity Take-Off (5D BIM)",
    detail: "Accurate quantities and BOQs extracted directly from BIM models.",
    image: bim5dBoq,
    alt: "Rolled blueprints, calculator, and coins representing 5D BIM quantity take-off",
  },
  {
    number: "06",
    title: "Scan to BIM",
    detail: "Conversion of point cloud and survey data into intelligent BIM models.",
    image: bimScanModel,
    alt: "Point-cloud scan to intelligent BIM model",
  },
  {
    number: "07",
    title: "Construction Documentation",
    detail: "Plans, elevations, sections, schedules and detailed drawings generated from BIM models.",
    isBlueprintSvg: true,
    alt: "Technical architectural CAD and Revit construction documentation sheet",
  },
];

const BIM_DIMENSIONS = [
  {
    code: "3D",
    title: "Intelligent Modeling",
    image: bimHeroWireframe,
    alt: "3D intelligent architectural and wireframe BIM model",
  },
  {
    code: "4D",
    title: "Time & Construction Sequencing",
    image: bim4dConstruction,
    alt: "4D construction sequencing with tower crane and structural frame",
  },
  {
    code: "5D",
    title: "Cost Estimation & Quantity Management",
    image: bim5dBoq,
    alt: "5D BIM cost estimation and BOQ management",
  },
  {
    code: "6D",
    title: "Sustainability & Facility Management",
    image: sustainableFacade,
    alt: "6D sustainable biophilic building facade and facility lifecycle",
  },
];

const SOFTWARE_TOOLS = [
  { name: "Autodesk Revit", badge: "R", tone: "#2563eb" },
  { name: "Autodesk Navisworks", badge: "N", tone: "#0284c7" },
  { name: "AutoCAD", badge: "A", tone: "#dc2626" },
  { name: "Dynamo", badge: "D", tone: "#ea580c", isPrism: true },
  { name: "Twinmotion", badge: "T", tone: "#0ea5e9" },
];

const WHY_CHOOSE_POINTS = [
  "Integrated Architecture, Structural & MEP BIM services",
  "Quality-focused BIM deliverables",
  "Experienced coordination team",
  "Cost-effective and timely project execution",
  "Client-centric approach with scalable solutions",
];

function CadDocumentationIllustration() {
  return (
    <svg
      viewBox="0 0 260 150"
      className="sea-bim2-cad-svg"
      role="img"
      aria-label="Technical architectural CAD and Revit construction documentation sheet"
    >
      <rect x="0" y="0" width="260" height="150" fill="#f7fbfc" />
      <g stroke="#cbdce0" strokeWidth="0.7">
        <line x1="0" y1="30" x2="260" y2="30" />
        <line x1="0" y1="60" x2="260" y2="60" />
        <line x1="0" y1="90" x2="260" y2="90" />
        <line x1="0" y1="120" x2="260" y2="120" />
        <line x1="40" y1="0" x2="40" y2="150" />
        <line x1="80" y1="0" x2="80" y2="150" />
        <line x1="120" y1="0" x2="120" y2="150" />
        <line x1="160" y1="0" x2="160" y2="150" />
        <line x1="200" y1="0" x2="200" y2="150" />
      </g>
      <rect x="14" y="14" width="232" height="122" fill="none" stroke="#183842" strokeWidth="1.4" />
      <rect x="26" y="24" width="136" height="96" fill="none" stroke="#0b2831" strokeWidth="1.6" />
      <line x1="26" y1="70" x2="162" y2="70" stroke="#006b80" strokeWidth="1.2" />
      <line x1="92" y1="24" x2="92" y2="120" stroke="#0b2831" strokeWidth="1.2" />
      <path d="M92 48 A16 16 0 0 1 108 64" fill="none" stroke="#006b80" strokeWidth="1" strokeDasharray="2 2" />
      <rect x="174" y="24" width="60" height="44" fill="none" stroke="#0b2831" strokeWidth="1.2" />
      <line x1="174" y1="38" x2="234" y2="38" stroke="#50737e" strokeWidth="0.9" />
      <line x1="174" y1="52" x2="234" y2="52" stroke="#50737e" strokeWidth="0.9" />
      <rect x="174" y="78" width="60" height="42" fill="none" stroke="#006b80" strokeWidth="1.1" />
      <line x1="184" y1="90" x2="224" y2="90" stroke="#0b2831" strokeWidth="1" />
      <line x1="184" y1="100" x2="220" y2="100" stroke="#50737e" strokeWidth="0.9" />
      <line x1="184" y1="110" x2="212" y2="110" stroke="#50737e" strokeWidth="0.9" />
    </svg>
  );
}

export default function SeaBimCopy() {
  const scrollToSection = (id: string) => {
    if (typeof document === "undefined") return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <SeaProjectShell footerHeading={<>Precision models<br />behind every build.</>}>
      <main className="sea-bim2">
        {/* 1. HERO BAND */}
        <section className="sea-bim2-hero" aria-labelledby="bim2-hero-title">
          <div className="sea-bim2-hero-slash" aria-hidden="true" />
          <div className="sea-bim2-container sea-bim2-hero-grid">
            <div className="sea-bim2-hero-copy">
              <div className="sea-bim2-eyebrow-row">
                <span className="sea-bim2-eyebrow">BIM SERVICES</span>
                <span className="sea-bim2-eyebrow-line" aria-hidden="true" />
              </div>

              <h1 id="bim2-hero-title" className="sea-bim2-hero-title">
                <span>BUILDING</span>
                <span>THE FUTURE.</span>
                <span className="sea-bim2-accent">DIGITALLY.</span>
              </h1>

              <p className="sea-bim2-hero-sub">
                Intelligent BIM solutions integrating architecture, structure and MEP for
                precision-driven project delivery.
              </p>

              <div className="sea-bim2-hero-actions">
                <Link to="/contact" className="sea-bim2-pill-btn">
                  <span>Discuss Your BIM Services</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  className="sea-bim2-ghost-btn"
                  onClick={() => scrollToSection("bim2-about")}
                >
                  <span className="sea-bim2-play-ring" aria-hidden="true">
                    <Play size={12} fill="currentColor" />
                  </span>
                  <span>Watch Overview</span>
                </button>
              </div>
            </div>

            <div className="sea-bim2-hero-media">
              <img
                src={bimHeroWireframe}
                alt="Modern glass and concrete building transitioning into a glowing cyan 3D BIM wireframe model"
                loading="eager"
              />
            </div>
          </div>
        </section>

        {/* 2. ABOUT BIM BAND */}
        <section id="bim2-about" className="sea-bim2-about" aria-labelledby="bim2-about-title">
          <div className="sea-bim2-container sea-bim2-about-grid">
            <div className="sea-bim2-about-copy">
              <div className="sea-bim2-eyebrow-row">
                <span className="sea-bim2-eyebrow">ABOUT BIM</span>
                <span className="sea-bim2-eyebrow-line" aria-hidden="true" />
              </div>

              <h2 id="bim2-about-title" className="sea-bim2-heading">
                BEYOND DRAWINGS.
                <br />
                INTO <span className="sea-bim2-accent">INTELLIGENCE.</span>
              </h2>

              <p className="sea-bim2-body">
                BIM transforms architectural, structural and MEP information into intelligent
                digital building models.
              </p>

              <ul className="sea-bim2-pillars" aria-label="BIM core advantages">
                {ABOUT_PILLARS.map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <li key={pillar.label} className="sea-bim2-pillar">
                      <Icon size={24} strokeWidth={1.6} className="sea-bim2-pillar-icon" aria-hidden="true" />
                      <span>{pillar.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="sea-bim2-about-media">
              <div className="sea-bim2-about-cutaway">
                <img
                  src={bimMepCutaway}
                  alt="BIM cutaway showing coordinated structural frame and color-coded MEP systems"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. OUR BIM SERVICES BAND */}
        <section id="bim2-services" className="sea-bim2-services" aria-labelledby="bim2-services-title">
          <div className="sea-bim2-container sea-bim2-services-layout">
            <div className="sea-bim2-services-intro">
              <div className="sea-bim2-eyebrow-row">
                <span className="sea-bim2-eyebrow">OUR BIM SERVICES</span>
                <span className="sea-bim2-eyebrow-line" aria-hidden="true" />
              </div>

              <h2 id="bim2-services-title" className="sea-bim2-heading sea-bim2-heading--compact">
                EVERY DISCIPLINE.
                <br />
                ONE DIGITAL MODEL.
              </h2>

              <button
                type="button"
                className="sea-bim2-pill-btn"
                onClick={() => scrollToSection("bim2-dimensions")}
              >
                <span>Explore All Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="sea-bim2-services-rail">
              {BIM_SERVICES.map((service) => (
                <article
                  key={service.number}
                  className="sea-bim2-service-card"
                  title={service.detail}
                >
                  <div className="sea-bim2-service-head">
                    <span className="sea-bim2-service-num">{service.number}</span>
                    <h3>{service.title}</h3>
                  </div>
                  <p className="sea-bim2-service-desc">{service.detail}</p>
                  <div className="sea-bim2-service-thumb">
                    {service.isBlueprintSvg ? (
                      <CadDocumentationIllustration />
                    ) : (
                      <img src={service.image} alt={service.alt} loading="lazy" />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. BIM DIMENSIONS BAND */}
        <section id="bim2-dimensions" className="sea-bim2-dimensions" aria-labelledby="bim2-dimensions-title">
          <div className="sea-bim2-container sea-bim2-dimensions-layout">
            <div className="sea-bim2-dimensions-intro">
              <div className="sea-bim2-eyebrow-row">
                <span className="sea-bim2-eyebrow">BIM DIMENSIONS</span>
                <span className="sea-bim2-eyebrow-line" aria-hidden="true" />
              </div>

              <h2 id="bim2-dimensions-title" className="sea-bim2-heading sea-bim2-heading--compact">
                FROM 3D MODELS
                <br />
                TO PROJECT
                <br />
                INTELLIGENCE.
              </h2>

              <p className="sea-bim2-body">
                Unlock greater value with advanced BIM dimensions.
              </p>

              <Link to="/projects/$slug" params={{ slug: "bim" }} className="sea-bim2-pill-btn">
                <span>Learn More</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>

            <div className="sea-bim2-dimensions-strip">
              {BIM_DIMENSIONS.map((dim) => (
                <article key={dim.code} className="sea-bim2-dim-card">
                  <div className="sea-bim2-dim-copy">
                    <span className="sea-bim2-dim-code">{dim.code}</span>
                    <p>{dim.title}</p>
                  </div>
                  <div className="sea-bim2-dim-media">
                    <img src={dim.image} alt={dim.alt} loading="lazy" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SOFTWARE EXPERTISE BAND */}
        <section className="sea-bim2-software" aria-labelledby="bim2-software-title">
          <div className="sea-bim2-container sea-bim2-software-layout">
            <div className="sea-bim2-software-intro">
              <div className="sea-bim2-eyebrow-row">
                <span className="sea-bim2-eyebrow">SOFTWARE EXPERTISE</span>
                <span className="sea-bim2-eyebrow-line" aria-hidden="true" />
              </div>

              <h2 id="bim2-software-title" className="sea-bim2-heading sea-bim2-heading--compact">
                POWERED BY
                <br />
                INDUSTRY-LEADING
                <br />
                TECHNOLOGY.
              </h2>
            </div>

            <ul className="sea-bim2-software-grid" aria-label="BIM software expertise">
              {SOFTWARE_TOOLS.map((tool) => (
                <li key={tool.name} className="sea-bim2-software-item">
                  <div
                    className={`sea-bim2-software-badge${tool.isPrism ? " is-prism" : ""}`}
                    style={{ "--tool-color": tool.tone } as React.CSSProperties}
                    aria-hidden="true"
                  >
                    <span>{tool.badge}</span>
                  </div>
                  <span className="sea-bim2-software-name">{tool.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. WHY CHOOSE SEA BAND */}
        <section id="bim2-why" className="sea-bim2-why" aria-labelledby="bim2-why-title">
          <div className="sea-bim2-why-grid">
            <div className="sea-bim2-why-media">
              <img
                src={archResidential}
                alt="Architectural development engineered with integrated BIM workflows"
                loading="lazy"
              />
            </div>

            <div className="sea-bim2-why-content">
              <div className="sea-bim2-why-heading-col">
                <div className="sea-bim2-eyebrow-row">
                  <span className="sea-bim2-eyebrow">WHY CHOOSE SEA</span>
                  <span className="sea-bim2-eyebrow-line" aria-hidden="true" />
                </div>

                <h2 id="bim2-why-title" className="sea-bim2-heading sea-bim2-heading--compact">
                  PRECISION IN EVERY MODEL.
                  <br />
                  <span className="sea-bim2-accent">CONFIDENCE</span> IN EVERY PROJECT.
                </h2>
              </div>

              <ul className="sea-bim2-why-list">
                {WHY_CHOOSE_POINTS.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={18} className="sea-bim2-why-check" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. LET'S BUILD DIGITALLY CTA BAND */}
        <section className="sea-bim2-cta" aria-labelledby="bim2-cta-title">
          <div className="sea-bim2-container sea-bim2-cta-row">
            <h2 id="bim2-cta-title" className="sea-bim2-cta-title">
              LET&apos;S BUILD <span className="sea-bim2-cta-accent">DIGITALLY.</span>
            </h2>

            <p className="sea-bim2-cta-copy">
              Partner with Studio for Eclectic Architecture India Pvt. Ltd. to streamline design
              coordination and deliver projects with confidence using BIM technology.
            </p>

            <Link to="/contact" className="sea-bim2-cta-btn">
              <span>Contact Our Team</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
    </SeaProjectShell>
  );
}
