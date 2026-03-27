import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageState from "../components/PageState";
import { useEnquiry } from "../context/EnquiryContext";
import { getProductImage, handleProductImageError } from "../utils/imageUtils";

function MyEnquiriesPage() {
  const { savedEnquiries } = useEnquiry();

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <Navbar />

      <main className="page-main py-8 md:py-12">
        <div className="page-header">
          <p className="eyebrow">History</p>
          <h1 className="page-heading text-3xl sm:text-[38px]">
            My Enquiries
          </h1>
          <p className="muted-copy mt-2">
            View saved enquiry records and the products included in each request.
          </p>
          {savedEnquiries.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="chip border-[#d8e5f5] bg-[#eaf3ff] text-[#0071e3]">{savedEnquiries.length} saved enquiries</div>
              <div className="chip border-[#e4d9f2] bg-[#f3eaff] text-[#6a58a5]">Stored locally for now</div>
            </div>
          )}
        </div>

        {savedEnquiries.length === 0 ? (
          <PageState
            eyebrow="Empty State"
            title="No saved enquiries yet"
            message="Submitted enquiries will appear here once you complete the enquiry form."
            actionLabel="Start an Enquiry"
            actionTo="/enquiry"
          />
        ) : (
          <div className="space-y-5">
            {savedEnquiries.map((enquiry) => (
              <article key={enquiry.enquiryId} className="surface-card p-5 sm:p-6">
                <div className="flex flex-col gap-4 border-b border-[#e5e5e7] pb-5 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="eyebrow">Saved Enquiry</p>
                    <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1d1d1f]">
                      {enquiry.enquiryId}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                      {new Date(enquiry.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="pastel-blue-surface rounded-2xl p-4">
                      <p className="eyebrow">Customer</p>
                      <p className="mt-2 text-sm font-medium text-[#1d1d1f]">
                        {enquiry.customer?.name || "No name provided"}
                      </p>
                      <p className="mt-1 text-sm text-[#6e6e73]">
                        {enquiry.customer?.email || "No email provided"}
                      </p>
                      <p className="mt-1 text-sm text-[#6e6e73]">
                        {enquiry.customer?.phone || "No phone provided"}
                      </p>
                    </div>

                    <div className="pastel-lavender-surface rounded-2xl p-4">
                      <p className="eyebrow">Message</p>
                      <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                        {enquiry.customer?.message || "No message included for this enquiry."}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="eyebrow">Products Included</p>
                  <div className="mt-4 grid gap-4">
                    {(Array.isArray(enquiry.items) ? enquiry.items : []).map((item) => (
                      <div
                        key={`${enquiry.enquiryId}-${item.id || item.slug || item.name}`}
                        className="grid gap-4 rounded-2xl border border-[#e5e5e7] bg-[#fbfbfc] p-4 sm:grid-cols-[112px_1fr]"
                      >
                        <div className="overflow-hidden rounded-2xl border border-[#e5e5e7] bg-white max-sm:aspect-[4/3]">
                          <img
                            src={getProductImage(item.image)}
                            alt={item.name || "Product"}
                            onError={handleProductImageError}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div>
                          <p className="eyebrow">{item.brand || "Unknown Brand"}</p>
                          <h3 className="mt-2 text-lg font-semibold text-[#1d1d1f]">
                            {item.name || "Unnamed Product"}
                          </h3>
                          <p className="mt-2 text-sm capitalize text-[#6e6e73]">
                            Category: {item.category || "uncategorized"}
                          </p>
                          <p className="mt-2 text-base font-semibold text-[#0071e3]">
                            {typeof item.price === "number" ? `₹${item.price}` : "Price on request"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MyEnquiriesPage;
