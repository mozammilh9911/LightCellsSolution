
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Biotechnology.css";
import Carousel from "./Carousel";

// ==========================================
// 6 FEATURED PRODUCTS
// ==========================================

const BIOTECH_FEATURED_PRODUCTS = [
  {
    "id": 1,
    "name": "Multichannel Pipette",
    "category": "Plastic Labware",
    "tag": "Pipettes",
    "description": "Multichannel pipette designed for accurate liquid handling in laboratory applications.",
    "image": "/images/products/01-multichannel-pipette.png"
  },
  {
    "id": 2,
    "name": "Variable Volume Micro Pipette",
    "category": "Plastic Labware",
    "tag": "Pipettes",
    "description": "Adjustable volume micropipette for precise liquid measurement and dispensing.",
    "image": "/images/products/02-variable-volume-micro-pipette.png"
  },
  {
    "id": 3,
    "name": "Pipette Pump",
    "category": "Plastic Labware",
    "tag": "Pipettes",
    "description": "Laboratory pipette pump for controlled liquid transfer.",
    "image": "/images/products/03-pipette-pump.png"
  },
  {
    "id": 4,
    "name": "Pasture Pipette",
    "category": "Plastic Labware",
    "tag": "Pipettes",
    "description": "Disposable pipette for transferring small quantities of liquids.",
    "image": "/images/products/04-pasture-pipette.png"
  },
  {
    "id": 5,
    "name": "Petri Dish Disposable (Round Shape)",
    "category": "Plastic Labware",
    "tag": "Petri Dishes",
    "description": "Disposable round petri dish for laboratory culture and sample testing.",
    "image": "/images/products/05-petri-dish-disposable-round-shape.png"
  },
  {
    "id": 6,
    "name": "Petri Dish Disposable (Square Shape)",
    "category": "Plastic Labware",
    "tag": "Petri Dishes",
    "description": "Disposable square petri dish for laboratory culture applications.",
    "image": "/images/products/06-petri-dish-disposable-square-shape.png"
  },
];

// ==========================================
// 8 PRODUCT CATEGORY CARDS
// ==========================================

const SOLUTIONS_CARDS_DATA = [
  {
    id: 1,
    title: "Antibodies",
    description:
      "Antibody options for immunoassays, target detection, and laboratory research.",
    images: [
      "/images/categories/research-antibodies.avif",
      "/images/categories/research-antibodies.avif",
    ],
  },
  {
    id: 2,
    title: "Assay Kits",
    description:
      "Assay formats for routine measurements and life science research.",
    images: [
      "/images/categories/assay-kits.webp",
      "/images/categories/assay-kits.webp",
    ],
  },
  {
    id: 3,
    title: "Cell Culture & Media",
    description:
      "Media and related supplies for cell culture workflows.",
    images: [
      "/images/categories/cell-culture-media.webp",
      "/images/categories/cell-culture-media.webp",
    ],
  },
  {
    id: 4,
    title: "ELISA Kits",
    description:
      "ELISA formats for target detection and quantitative analysis.",
    images: [
      "/images/categories/elisa-kits.jpg",
      "/images/categories/elisa-kits.jpg",
    ],
  },
  {
    id: 5,
    title: "Laboratory Equipment",
    description:
      "Equipment options for sample preparation, measurement, and routine lab work.",
    images: [
      "/images/categories/laboratory-equipment.jpg",
      "/images/categories/laboratory-equipment.jpg",
    ],
  },
  {
    id: 6,
    title: "Molecular Biology Reagents",
    description:
      "Reagents and kits for nucleic acid preparation and molecular biology workflows.",
    images: [
      "/images/categories/molecular-biology-reagents.png",
      "/images/categories/molecular-biology-reagents.png",
    ],
  },
  {
    id: 7,
    title: "Proteins & Enzymes",
    description:
      "Protein and enzyme reagents for biochemical assays and research.",
    images: [
      "/images/categories/proteins-enzymes.avif",
      "/images/categories/proteins-enzymes.avif",
    ],
  },
  {
    id: 8,
    title: "Custom Services",
    description:
      "Discuss custom synthesis, assay support, and project-specific laboratory needs.",
    images: [
      "/images/categories/custom-services.png",
            "/images/categories/custom-services.png",

    ],
  },
];

// ==========================================
// 8 ADVANCED SCIENTIFIC DIVISIONS
// ==========================================

const STYLISH_BOXES_DATA = [
  {
    id: 1,
    icon: "🧬",
    title: "Next-Generation Sequencing (NGS) Analysis",
    description:
      "Support for organizing sequencing data and preparing clear downstream reports.",
  },
  {
    id: 2,
    icon: "🔬",
    title: "Global Proteome Analysis",
    description:
      "Protein-level data review for comparing samples and exploring biological patterns.",
  },
  {
    id: 3,
    icon: "💊",
    title: "Drug Screening & Molecular Dynamics",
    description:
      "Early-stage compound evaluation that combines laboratory and computational approaches.",
  },
  {
    id: 4,
    icon: "🧪",
    title: "Custom Synthesis",
    description:
      "Discuss project-specific peptide or compound preparation with our team.",
  },
  {
    id: 5,
    icon: "🥗",
    title: "Food & Cosmetics Product Testing",
    description:
      "Laboratory testing support for food, personal-care, and healthcare product teams.",
  },
  {
    id: 6,
    icon: "✒️",
    title: "Scientific Writing Support",
    description:
      "Help shaping manuscripts, proposals, and technical materials for scientific audiences.",
  },
  {
    id: 7,
    icon: "🔧",
    title: "Lab Instrument Service & AMC",
    description:
      "Discuss equipment installation, routine calibration, preventive care, and maintenance plans.",
  },
  {
    id: 8,
    icon: "🛡️",
    title: "Assays, Antibodies & Recombinant Proteins",
    description:
      "Find assay, antibody, and protein reagents suited to your research application.",
  },
];

// ==========================================
// PRODUCT CATEGORY CARD COMPONENT
// ==========================================

function SolutionCard({ item }) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImgIndex(
        (prev) => (prev + 1) % item.images.length
      );
    }, 4000);

    return () => clearInterval(timer);
  }, [item.images.length]);

  return (
    <div className="gbt-pill-card">
      <div className="card-top-image">
        {item.images.map((imgUrl, idx) => (
          <img
            key={idx}
            src={imgUrl}
            alt={item.title}
            className={`sliding-img ${
              idx === currentImgIndex ? "active" : ""
            }`}
            loading="lazy"
          />
        ))}

        <div className="image-gloss-overlay"></div>
      </div>

      <div className="card-bottom-body">
        <h3 className="card-title-text">{item.title}</h3>

        <p>{item.description}</p>

        <Link
          to="/biotechnology/products"
          className={`styled-circle-btn ${
            item.id % 2 === 0 ? "cyan-variant" : ""
          }`}
        >
          <span className="arrow-icon">→</span>
        </Link>
      </div>
    </div>
  );
}

// ==========================================
// MAIN BIOTECHNOLOGY PAGE
// ==========================================

export default function Biotechnology() {
  const [inquiryProduct, setInquiryProduct] = useState(null);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const { hash } = useLocation();

  // Scroll to Advanced Scientific Divisions when linked
  useEffect(() => {
    if (hash !== "#advanced-scientific-divisions") return;

    document
      .getElementById("advanced-scientific-divisions")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }, [hash]);

  return (
    <div className="biotechnology-page">

      {/* 1. CAROUSEL HERO SECTION */}
      <Carousel />

      {/* 2. ABOUT SECTION */}
      <section id="about-section" className="about-section">
        <div className="section-header">
          <h2>About Our Life Sciences Division</h2>

          <p>
            Welcome to Light Cells Solutions, your trusted partner at the
            intersection of advanced technology and life sciences. We drive
            innovation and excellence by delivering cutting-edge digital
            platforms, smart laboratory equipment, and specialized technical
            support — empowering researchers, academic institutions, and
            industry laboratories to achieve more.
          </p>

          <p>
            From streamlining day-to-day scientific workflows with intelligent
            informatics to supplying high-performance laboratory solutions,
            we bridge the gap between complex scientific needs and reliable
            execution.
          </p>

          <blockquote className="about-quote">
            Empowering technology, advancing science — that’s Light Cells
            Solutions.
          </blockquote>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section className="products-section">
        <div className="solutions-container">
          <div
            className="section-header text-center"
            style={{ marginBottom: "40px" }}
          >
            <h2>Our Featured Products</h2>

            <p>
               Antibodies, assay kits, cell culture supplies, molecular
              reagents, proteins, and laboratory essentials.
            </p>
          </div>

          <div className="edge-product-grid">
            {BIOTECH_FEATURED_PRODUCTS.map((product) => (
              <div className="modern-product-card" key={product.id}>
                <div className="card-image-box">
                  <span className="badge-neon">{product.tag}</span>

                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <div className="image-overlay-glow"></div>
                </div>

                <div className="card-content-box">
                  <span className="category-tag">
                    {product.category}
                  </span>

                  <h3 className="product-title">{product.name}</h3>

                  <p className="product-desc">
                    {product.description}
                  </p>
                </div>

                <div className="card-action-bar">
                  <button
                    className="btn-cyan-glow"
                    onClick={() => setInquiryProduct(product)}
                  >
                    Instant Inquiry ⚡
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div
            className="see-more-container"
            style={{
              textAlign: "center",
              marginTop: "40px",
            }}
          >
            <Link to="/biotechnology/products#catalog-search">
              <button className="see-more-btn">
                See More Products <span className="arrow">→</span>
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATEGORY SOLUTIONS GRID */}
      <section className="solutions-cards-section">
        <div className="solutions-container">
          <div className="solutions-section-heading">
            <h2 className="solutions-main-title">
              Product Categories
            </h2>

            <p>
              Browse antibodies, assay kits, cell culture supplies, molecular
              biology reagents, proteins, and custom research support.
            </p>
          </div>

          <div className="solutions-grid">
            {SOLUTIONS_CARDS_DATA.map((card) => (
              <SolutionCard key={card.id} item={card} />
            ))}
          </div>
        </div>
      </section>

      
      {/* 5. ADVANCED SCIENTIFIC DIVISIONS & SERVICES */}
      <section
        id="advanced-scientific-divisions"
        className={`stylish-boxes-section${
          hash === "#advanced-scientific-divisions"
            ? " is-highlighted"
            : ""
        }`}
      >
        <div className="solutions-container">
          <div
            className="section-header text-center"
            style={{ marginBottom: "40px" }}
          >
            <h2>
              Advanced Scientific Divisions & Capabilities
            </h2>

            <p>
              Explore research services, technical support, laboratory
              solutions, and equipment care.
            </p>
          </div>

          <div className="stylish-boxes-grid">

            {/* ADVANCED SCIENTIFIC DIVISIONS */}
            {STYLISH_BOXES_DATA.map((box) => (
              <div className="stylish-grid-box" key={`division-${box.id}`}>
                <div className="stylish-box-header">
                  <div className="box-icon-wrap">
                    {box.icon}
                  </div>

                  <h3 className="stylish-box-title">
                    {box.title}
                  </h3>
                </div>

                <p className="stylish-box-desc">
                  {box.description}
                </p>
              </div>
            ))}

            {/* SERVICES - ADDED TO THE SAME GRID */}
            <Link
              to="/biotechnology/#advanced-scientific-divisions"
              className="stylish-grid-box service-card"
              key="service-implementation"
            >
              <div className="stylish-box-header">
                <div className="box-icon-wrap">⚙️</div>

                <h3 className="stylish-box-title">
                  Implementation
                </h3>
              </div>

              <p className="stylish-box-desc">
                Plan LIMS, ELN, and scientific data workflows around your
                laboratory processes.
              </p>
            </Link>

            <Link
              to="/biotechnology/#advanced-scientific-divisions"
              className="stylish-grid-box service-card"
              key="service-validation"
            >
              <div className="stylish-box-header">
                <div className="box-icon-wrap">✓</div>

                <h3 className="stylish-box-title">
                  Validation
                </h3>
              </div>

              <p className="stylish-box-desc">
                Organize documentation, system testing, and validation
                activities for laboratory workflows.
              </p>
            </Link>

            <Link
              to="/biotechnology/#advanced-scientific-divisions"
              className="stylish-grid-box service-card"
              key="service-consulting"
            >
              <div className="stylish-box-header">
                <div className="box-icon-wrap">💡</div>

                <h3 className="stylish-box-title">
                  Consulting
                </h3>
              </div>

              <p className="stylish-box-desc">
                Get guidance on laboratory technology, product selection,
                and research workflows.
              </p>
            </Link>

            <Link
              to="/biotechnology/#advanced-scientific-divisions"
              className="stylish-grid-box service-card"
              key="service-automation"
            >
              <div className="stylish-box-header">
                <div className="box-icon-wrap">🤖</div>

                <h3 className="stylish-box-title">
                  Automation
                </h3>
              </div>

              <p className="stylish-box-desc">
                Identify repetitive tasks and explore practical opportunities
                to streamline lab work.
              </p>
            </Link>

          </div>
        </div>
      </section>


      {/* 7. STATS SECTION */}
      {/*
      <section className="stats-section">
        <div className="stat-card">
          <h2>Products</h2>
          <p>Research supplies and lab essentials</p>
        </div>

        <div className="stat-card">
          <h2>Informatics</h2>
          <p>Tools for laboratory information workflows</p>
        </div>

        <div className="stat-card">
          <h2>Support</h2>
          <p>Service and maintenance enquiries</p>
        </div>
      </section>
      */}

      {/* 8. CONTACT SECTION */}
      <section className="cta-section">
        <h2>
          Looking for a laboratory product or service?
        </h2>

        <p>
          Tell us what your team needs and we can help direct your enquiry.
        </p>

        <Link to="/biotechnology/contact">
          <button className="contact-btn">
            Contact Us
          </button>
        </Link>
      </section>

      {/* 9. FLOATING HELP BUTTON */}
      <button
        className="floating-help-btn"
        onClick={() => setIsHelpOpen(!isHelpOpen)}
        title="Need Assistance?"
      >
        {isHelpOpen ? "✕" : "💬"}
      </button>

      {/* HELP POPUP */}
      {isHelpOpen && (
        <div className="help-popup-card">
          <div className="help-header">
            <h3>Life Sciences Support Assistant</h3>

            <p>
              Ask us about products, informatics, or laboratory support.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();

              alert(
                "This support form is a preview and is not connected to a submission service yet."
              );

              setIsHelpOpen(false);
            }}
          >
            <div className="form-field">
              <label>Your Name</label>

              <input
                type="text"
                required
                placeholder="Dr. / Mr. / Ms. Name"
              />
            </div>

            <div className="form-field">
              <label>Email Address</label>

              <input
                type="email"
                required
                placeholder="name@institution.com"
              />
            </div>

            <div className="form-field">
              <label>Your Query</label>

              <textarea
                rows="3"
                required
                placeholder="Tell us about the products or support you are looking for..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="help-submit-btn"
            >
              Send Support Request 🚀
            </button>
          </form>
        </div>
      )}

      {/* 10. PRODUCT INQUIRY MODAL */}
      {inquiryProduct && (
        <div
          className="glass-modal-backdrop"
          onClick={() => setInquiryProduct(null)}
        >
          <div
            className="glass-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setInquiryProduct(null)}
            >
              ✕
            </button>

            <div className="modal-header">
              <span className="modal-tag">
                PRODUCT INQUIRY
              </span>

              <h3>{inquiryProduct.name}</h3>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                alert(
                  "This product enquiry form is a preview and is not connected to a submission service yet."
                );

                setInquiryProduct(null);
              }}
            >
              <div className="form-field">
                <label>Your Name</label>

                <input
                  type="text"
                  required
                  placeholder="Dr. / Mr. / Ms. Full Name"
                />
              </div>

              <div className="form-field">
                <label>Contact Email / Phone</label>

                <input
                  type="text"
                  required
                  placeholder="contact@lab-institution.com"
                />
              </div>

              <div className="form-field">
                <label>Target Quantity</label>

                <input
                  type="number"
                  min="1"
                  defaultValue="1"
                />
              </div>

              <div className="form-field">
                <label>Custom Specifications / Remarks</label>

                <textarea
                  rows="3"
                  placeholder="Mention volume capacity, delivery timeline, or tender specs..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-cyan-glow full-width"
              >
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
