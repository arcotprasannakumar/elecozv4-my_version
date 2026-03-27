import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageState from "../components/PageState";
import { useEnquiry } from "../context/EnquiryContext";
import { getProductImage, handleProductImageError } from "../utils/imageUtils";

function EnquiryPage() {
  const {
    enquiryItems,
    enquiryCount,
    removeFromEnquiry,
    clearEnquiry,
    submitEnquiry,
  } = useEnquiry();
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const submissionSucceeded = submitEnquiry(formValues);

    if (submissionSucceeded) {
      setFormValues({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <Navbar />

      <main className="page-main py-8 md:py-12">
        <div className="page-header-row">
          <div>
            <p className="eyebrow">Enquiry</p>
            <h1 className="page-heading text-3xl sm:text-[38px]">
              Create Enquiry
            </h1>
            <p className="muted-copy mt-2">
              Collect products for a simple B2B-style enquiry flow and save the request locally.
            </p>
            {enquiryCount > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="chip border-[#d8e5f5] bg-[#eaf3ff] text-[#0071e3]">{enquiryCount} products selected</div>
                <div className="chip border-[#d7eadc] bg-[#e8f7ee] text-[#2b6f49]">Ready to submit</div>
              </div>
            )}
          </div>

          {enquiryCount > 0 && (
            <button
              type="button"
              onClick={clearEnquiry}
              className="secondary-button px-4 py-2.5"
            >
              Clear Enquiry
            </button>
          )}
        </div>

        {enquiryItems.length === 0 ? (
          <div>
            <PageState
              eyebrow="Empty State"
              title="No enquiry items yet"
              message="Add products to your enquiry list to prepare a simple request."
            />
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/products" className="primary-button">
                Browse Products
              </Link>
              <Link to="/my-enquiries" className="secondary-button">
                View My Enquiries
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8">
            <section className="space-y-4">
              {enquiryItems.map((item) => {
                const itemName = item.name || "Unnamed Product";
                const itemImage = getProductImage(item.image);
                const itemPrice =
                  typeof item.price === "number" ? `₹${item.price}` : "Price on request";

                return (
                  <article
                    key={item.id || item.slug || itemName}
                    className="surface-card grid gap-4 p-4 sm:grid-cols-[152px_1fr] sm:p-5"
                  >
                    <div className="overflow-hidden rounded-[24px] border border-[#e5e5e7] bg-[#f7f7f8] max-sm:aspect-[4/3]">
                      <img
                        src={itemImage}
                        alt={itemName}
                        onError={handleProductImageError}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="eyebrow">{item.brand || "Unknown Brand"}</p>
                        <h2 className="mt-2 text-xl font-semibold text-[#1d1d1f]">
                          {itemName}
                        </h2>
                        <p className="mt-2 text-sm capitalize text-[#6e6e73]">
                          Category: {item.category || "uncategorized"}
                        </p>
                        <p className="mt-3 text-base font-semibold text-[#0071e3]">
                          {itemPrice}
                        </p>
                      </div>

                        <div className="pastel-lavender-surface rounded-2xl p-4 sm:min-w-[210px]">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                            Actions
                          </p>
                        <div className="mt-3 flex flex-col gap-3">
                          <Link
                            to={item.slug ? `/product/${item.slug}` : "/products"}
                            className="primary-button px-4 py-2.5"
                          >
                            View Product
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromEnquiry(item.id)}
                            className="secondary-button px-4 py-2.5"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            <aside className="elevated-panel h-fit p-5 sm:p-6 lg:sticky lg:top-28">
              <p className="eyebrow">Details</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1d1d1f]">
                Enquiry Form
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                This is a frontend-only request form. Submitting saves a local enquiry record.
              </p>

              <div className="pastel-blue-surface mt-5 rounded-2xl px-4 py-4">
                <p className="text-sm font-semibold text-[#1d1d1f]">
                  B2B-friendly flow
                </p>
                <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                  Collect products first, then send one simple request with your basic contact details.
                </p>
              </div>

              <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="label-text">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formValues.name}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="label-text">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formValues.email}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Enter your email"
                  />
                </div>

                <div>
                  <label className="label-text">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formValues.phone}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label className="label-text">Message</label>
                  <textarea
                    name="message"
                    value={formValues.message}
                    onChange={handleInputChange}
                    className="input-field min-h-[120px] resize-y"
                    placeholder="Add a short enquiry message"
                  />
                </div>

                <button type="submit" className="primary-button w-full">
                  Submit Enquiry
                </button>
              </form>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default EnquiryPage;
