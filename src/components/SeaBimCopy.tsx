import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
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
import archResidential from "@/assets/Rega-prime-one.png";
import dim3dImg from "@/assets/3D Intelligent Modeling.png";
import dim4dImg from "@/assets/4D.png";
import dim5dImg from "@/assets/5D.png";
import dim6dImg from "@/assets/6D.png";
import architecturalBimImg from "@/assets/architectural-bim-modeling.png";
import structuralBimImg from "@/assets/structural-bim-modeling.png";
import mepBimImg from "@/assets/mep-bim-modeling.png";
import clashDetectionImg from "@/assets/clash-detection.png";
import quantityTakeOffImg from "@/assets/quantity-take-off.png";
import scanToBimImg from "@/assets/scan-to-bim.png";
import constructionDocumentationImg from "@/assets/construction-documentation.png";
import revitLogo from "@/assets/auto-desk.png";
import autocadLogo from "@/assets/Autocad.png";
import navisworksLogo from "@/assets/Navisworks.png";
import dynamoLogo from "@/assets/Dynamo.png";
import twinmotionLogo from "@/assets/Twinmotion.png";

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
    image: architecturalBimImg,
    alt: "Architectural BIM building model visualization",
  },
  {
    number: "02",
    title: "Structural BIM Modeling",
    detail: "RCC and steel structural modeling, reinforcement coordination, and shop drawings.",
    image: structuralBimImg,
    alt: "3D structural steel and concrete framing BIM model",
  },
  {
    number: "03",
    title: "MEP BIM Modeling",
    detail: "HVAC, electrical, plumbing and fire protection modeling with multidisciplinary coordination.",
    image: mepBimImg,
    alt: "Color-coded MEP systems BIM coordination model",
  },
  {
    number: "04",
    title: "BIM Coordination & Clash Detection",
    detail: "Identification and resolution of clashes before construction.",
    image: clashDetectionImg,
    alt: "Multidisciplinary BIM coordination and clash detection model",
  },
  {
    number: "05",
    title: "Quantity Take-Off (5D BIM)",
    detail: "Accurate quantities and BOQs extracted directly from BIM models.",
    image: quantityTakeOffImg,
    alt: "Blueprints and calculator representing 5D BIM quantity take-off",
  },
  {
    number: "06",
    title: "Scan to BIM",
    detail: "Conversion of point cloud and survey data into intelligent BIM models.",
    image: scanToBimImg,
    alt: "Point-cloud scan to intelligent BIM model",
  },
  {
    number: "07",
    title: "Construction Documentation",
    detail: "Plans, elevations, sections, schedules and detailed drawings generated from BIM models.",
    image: constructionDocumentationImg,
    alt: "Technical architectural CAD and Revit construction documentation sheet",
  },
];

const BIM_DIMENSIONS = [
  {
    code: "3D",
    title: "Intelligent Modeling",
    image: dim3dImg,
    alt: "3D intelligent architectural and wireframe BIM model",
  },
  {
    code: "4D",
    title: "Time & Construction Sequencing",
    image: dim4dImg,
    alt: "4D construction sequencing with tower crane and structural frame",
  },
  {
    code: "5D",
    title: "Cost Estimation & Quantity Management",
    image: dim5dImg,
    alt: "5D BIM cost estimation and quantity management",
  },
  {
    code: "6D",
    title: "Sustainability & Facility Management",
    image: dim6dImg,
    alt: "6D sustainable biophilic building facade and facility lifecycle",
  },
];

const SOFTWARE_TOOLS = [
  { name: "Autodesk Revit", image: revitLogo },
  { name: "AutoCAD", image: autocadLogo },
  { name: "Autodesk Navisworks", image: navisworksLogo },
  { name: "Dynamo", image: dynamoLogo },
  { name: "Twinmotion", image: twinmotionLogo },
];

const WHY_CHOOSE_POINTS = [
  "Integrated Architecture, Structural & MEP BIM services",
  "Quality-focused BIM deliverables",
  "Experienced coordination team",
  "Cost-effective and timely project execution",
  "Client-centric approach with scalable solutions",
];

export default function SeaBimCopy() {
  const servicesRailRef = useRef<HTMLDivElement>(null);
  const [activeServiceIndex, setActiveServiceIndex] = useState<number | null>(null);

  const scrollToSection = (id: string) => {
    if (typeof document === "undefined") return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const stepServices = (direction: -1 | 1) => {
    setActiveServiceIndex((prev) => {
      if (prev === null) return direction === 1 ? 0 : BIM_SERVICES.length - 1;
      return (prev + direction + BIM_SERVICES.length) % BIM_SERVICES.length;
    });
    const rail = servicesRailRef.current;
    if (rail && typeof rail.scrollBy === "function") {
      rail.scrollBy({ left: direction * 240, behavior: "smooth" });
    }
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
            <div className="sea-bim2-services-header">
              <h2 id="bim2-services-title" className="sea-bim2-heading sea-bim2-services-title">
                BIM Services
              </h2>

              <div className="sea-bim2-services-nav">
                <button
                  type="button"
                  className="sea-bim2-circle-btn"
                  aria-label="Previous BIM service"
                  onClick={() => stepServices(-1)}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="sea-bim2-circle-btn"
                  aria-label="Next BIM service"
                  onClick={() => stepServices(1)}
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="sea-bim2-services-rail" ref={servicesRailRef}>
              {BIM_SERVICES.map((service, index) => (
                <article
                  key={service.number}
                  className={`sea-bim2-service-card${activeServiceIndex === index ? " is-active" : ""}`}
                  title={service.detail}
                  onClick={() => setActiveServiceIndex(index)}
                >
                  <div className="sea-bim2-service-head">
                    <span className="sea-bim2-service-num">{service.number}</span>
                    <h3>{service.title}</h3>
                  </div>
                  <div className="sea-bim2-service-thumb">
                    <img src={service.image} alt={service.alt} loading="lazy" />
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
              <h2 id="bim2-dimensions-title" className="sea-bim2-heading sea-bim2-heading--compact">
                BIM
                <br />
                DIMENSIONS
              </h2>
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
              <h2 id="bim2-software-title" className="sea-bim2-heading sea-bim2-heading--compact">
                SOFTWARE
                <br />
                EXPERTISE
              </h2>
            </div>

            <ul className="sea-bim2-software-grid" aria-label="BIM software expertise">
              {SOFTWARE_TOOLS.map((tool) => (
                <li key={tool.name} className="sea-bim2-software-item">
                  <div className="sea-bim2-software-logo">
                    <img src={tool.image} alt={`${tool.name} logo`} loading="lazy" />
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
