
import React, { useEffect, useRef, useState } from "react";
import "./GetAQuote.css";
import products from "../data/lightcells-products.json";

function GetAQuote() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    product: [],
    quantity: "",
    message: "",
  });

  const [searchTerm, setSearchTerm] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const productDropdownRef = useRef(null);

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        productDropdownRef.current &&
        !productDropdownRef.current.contains(e.target)
      ) {
        setIsDropdownOpen(false);
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Search products by name, ID, label or specification
  const filteredProducts = products.filter((product) => {
    const searchValue = searchTerm.toLowerCase();

    return (
      String(product.name || "").toLowerCase().includes(searchValue) ||
      String(product.id || "").toLowerCase().includes(searchValue) ||
      String(product.label || "").toLowerCase().includes(searchValue) ||
      String(product.spec || "").toLowerCase().includes(searchValue) ||
      String(product.section || "").toLowerCase().includes(searchValue)
    );
  });

  // Select or deselect a product
  const toggleProduct = (productId) => {
    setFormData((prevData) => {
      const isSelected = prevData.product.includes(productId);

      return {
        ...prevData,
        product: isSelected
          ? prevData.product.filter((id) => id !== productId)
          : [...prevData.product, productId],
      };
    });
  };

  // Remove a selected product
  const removeProduct = (productId) => {
    setFormData((prevData) => ({
      ...prevData,
      product: prevData.product.filter((id) => id !== productId),
    }));
  };

  // Submit quote request
  const handleSubmit = (e) => {
    e.preventDefault();

    const selectedProducts = products.filter((product) =>
      formData.product.includes(product.id)
    );

    const quoteRequest = {
      ...formData,
      selectedProducts,
    };

    console.log("Quote Request:", quoteRequest);

    alert("Thank you! Your quote request has been submitted.");

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      product: [],
      quantity: "",
      message: "",
    });

    setSearchTerm("");
    setIsDropdownOpen(false);
  };

  return (
    <div className="get-quote-page">

      {/* HERO SECTION */}
      <section className="quote-hero">
        <div className="quote-hero-content">
          <span className="quote-eyebrow">
            LIGHTCELLS SOLUTIONS
          </span>

          <h1>
            Get a <span>Quote</span>
          </h1>

          <p>
            Tell us what you need. Our team will help you find
            the right scientific products, laboratory equipment
            and solutions for your requirements.
          </p>
        </div>
      </section>

      {/* QUOTE FORM SECTION */}
      <section className="quote-main-section">
        <div className="quote-container">
          <div className="quote-intro">
            <span className="quote-section-label">
              REQUEST A QUOTE
            </span>

            <h2>
              Let's discuss your <span>requirements</span>
            </h2>

            <p>
              Complete the form below with your details and
              requirements. Our team will get in touch with you.
            </p>
          </div>

          {/* FORM */}
          <div className="quote-form-layout">
            <div className="quote-form-wrapper">
              <form className="quote-form" onSubmit={handleSubmit}>
                <h3>
                  Request a Quick & Reliable Quotation
                </h3>

                <p className="quote-form-subtitle">
                  Please provide your details and product
                  requirements. Our team will get back to you shortly.
                </p>

                <div className="quote-form-grid">

                  {/* FIRST NAME */}
                  <div className="quote-field">
                    <label htmlFor="firstName">
                      First Name *
                    </label>

                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="Enter your first name"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* LAST NAME */}
                  <div className="quote-field">
                    <label htmlFor="lastName">
                      Last Name *
                    </label>

                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* EMAIL */}
                  <div className="quote-field quote-full-width">
                    <label htmlFor="email">
                      Email Address *
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* PHONE */}
                  <div className="quote-field quote-full-width">
                    <label htmlFor="phone">
                      Phone Number *
                    </label>

                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* COMPANY */}
                  <div className="quote-field quote-full-width">
                    <label htmlFor="company">
                      Company / Institution *
                    </label>

                    <input
                      type="text"
                      id="company"
                      name="company"
                      placeholder="Enter your company or institution name"
                      value={formData.company}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* MULTI-PRODUCT SELECTOR */}
                  <div
                    className="quote-field quote-full-width"
                    ref={productDropdownRef}
                  >
                    <label>
                      Products Required *
                    </label>

                    <div className="product-multiselect">

                      {/* SELECTED PRODUCT TAGS */}
                      {formData.product.length > 0 && (
                        <div className="selected-product-list">
                          {formData.product.map((productId) => {
                            const selectedProduct = products.find(
                              (item) => item.id === productId
                            );

                            if (!selectedProduct) return null;

                            return (
                              <span
                                className="selected-product-tag"
                                key={productId}
                              >
                                <span>
                                  {selectedProduct.label ||
                                    selectedProduct.name}
                                </span>

                                <button
                                  type="button"
                                  className="remove-product-button"
                                  aria-label={`Remove ${
                                    selectedProduct.name || "product"
                                  }`}
                                  onClick={() => removeProduct(productId)}
                                >
                                  ×
                                </button>
                              </span>
                            );
                          })}
                        </div>
                      )}

                      {/* SEARCH INPUT */}
                      <div className="product-search-wrapper">
                        <input
                          type="text"
                          className="product-search-input"
                          placeholder="Search and select products..."
                          value={searchTerm}
                          onFocus={() => setIsDropdownOpen(true)}
                          onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setIsDropdownOpen(true);
                          }}
                          autoComplete="off"
                          aria-expanded={isDropdownOpen}
                        />

                        <button
                          type="button"
                          className="product-dropdown-toggle"
                          onClick={() =>
                            setIsDropdownOpen((prev) => !prev)
                          }
                          aria-label="Toggle product list"
                        >
                          {isDropdownOpen ? "▲" : "▼"}
                        </button>
                      </div>

                      {/* DROPDOWN OPTIONS */}
                      {isDropdownOpen && (
                        <div className="product-dropdown-menu">
                          {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => {
                              const isSelected =
                                formData.product.includes(product.id);

                              return (
                                <button
                                  type="button"
                                  key={product.id}
                                  className={`product-dropdown-option ${
                                    isSelected ? "selected" : ""
                                  }`}
                                  onClick={() =>
                                    toggleProduct(product.id)
                                  }
                                >
                                  <span className="product-option-checkbox">
                                    {isSelected ? "✓" : ""}
                                  </span>

                                  <span className="product-option-details">
                                    <span className="product-option-name">
                                      {product.name || product.label}
                                    </span>

                                    <span className="product-option-meta">
                                      ID: {product.id}
                                      {product.spec
                                        ? ` | ${product.spec}`
                                        : ""}
                                      {product.section
                                        ? ` | ${product.section}`
                                        : ""}
                                    </span>
                                  </span>
                                </button>
                              );
                            })
                          ) : (
                            <p className="no-products-found">
                              No products found. Try another search.
                            </p>
                          )}
                        </div>
                      )}

                      <p className="product-selection-hint">
                        {formData.product.length} product(s) selected.
                        You can select multiple products.
                      </p>
                    </div>
                  </div>

                  {/* QUANTITY */}
                  <div className="quote-field quote-full-width">
                    <label htmlFor="quantity">
                      Required Quantity
                    </label>

                    <input
                      type="text"
                      id="quantity"
                      name="quantity"
                      placeholder="Enter required quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                    />
                  </div>

                  {/* MESSAGE */}
                  <div className="quote-field quote-full-width">
                    <label htmlFor="message">
                      Message / Product Requirements *
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      placeholder="Please describe your product requirements, specifications or any additional information..."
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="quote-submit-button"
                  disabled={formData.product.length === 0}
                >
                  Submit Quote Request
                  <span>→</span>
                </button>

                <p className="quote-privacy-note">
                  Your information will only be used to respond
                  to your quotation request.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default GetAQuote;
