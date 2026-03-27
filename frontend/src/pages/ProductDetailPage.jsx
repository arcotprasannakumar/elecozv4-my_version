import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageState from "../components/PageState";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useEnquiry } from "../context/EnquiryContext";
import {
  getProductBySlugAsync,
  getProductsByCategoryAsync,
} from "../services/productService";
import { getProductImage, handleProductImageError } from "../utils/imageUtils";

function ProductDetailPage() {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlistItem } = useWishlist();
  const { addToEnquiry } = useEnquiry();
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadProductPageData = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const productData = await getProductBySlugAsync(slug);

        if (!isMounted) {
          return;
        }

        if (!productData) {
          setProduct(null);
          setRelatedProducts([]);
          return;
        }

        const relatedProductsData = await getProductsByCategoryAsync(
          productData.category
        );

        if (!isMounted) {
          return;
        }

        setProduct(productData);
        setRelatedProducts(
          (Array.isArray(relatedProductsData) ? relatedProductsData : [])
            .filter((item) => item?.slug !== productData.slug)
            .slice(0, 3)
        );
      } catch {
        if (!isMounted) {
          return;
        }

        setProduct(null);
        setRelatedProducts([]);
        setErrorMessage("We couldn't load this product right now. Please try again.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadProductPageData();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const productName = product?.name || "Unnamed Product";
  const productBrand = product?.brand || "Unknown Brand";
  const productCategory = product?.category || "uncategorized";
  const productPrice = product?.price ?? null;
  const productDescription =
    product?.description ||
    "Product details are currently unavailable. Please contact support for more information.";
  const productImage = getProductImage(product?.image);
  const savedToWishlist = product?.id ? isInWishlist(product.id) : false;

  const getAvailability = (stockValue) => {
    if (typeof stockValue === "number") {
      if (stockValue > 0) {
        return {
          label: "In stock",
          tone: "border-green-200 bg-green-50 text-green-700",
        };
      }

      return {
        label: "Out of stock",
        tone: "border-red-200 bg-red-50 text-red-700",
      };
    }

    if (typeof stockValue === "string" && stockValue.trim() !== "") {
      const normalized = stockValue.toLowerCase();

      if (normalized.includes("out")) {
        return {
          label: "Out of stock",
          tone: "border-red-200 bg-red-50 text-red-700",
        };
      }

      if (
        normalized.includes("in") ||
        normalized.includes("limited") ||
        normalized.includes("available")
      ) {
        return {
          label: "In stock",
          tone: "border-green-200 bg-green-50 text-green-700",
        };
      }
    }

    return {
      label: "Availability: Contact for stock",
      tone: "border-gray-200 bg-gray-50 text-gray-700",
    };
  };

  const availability = getAvailability(product?.stock);
  const detailItems = [
    { label: "Brand", value: productBrand },
    { label: "Category", value: productCategory },
    { label: "Availability", value: availability.label },
    {
      label: "Price",
      value: productPrice !== null ? `₹${productPrice}` : "Price on request",
    },
  ];
  const assuranceItems = [
    {
      title: "Trusted Quality",
      description:
        "Selected to keep product information clear, dependable, and ready for real catalog growth.",
    },
    {
      title: "Fast Delivery",
      description:
        "Delivery and order support can plug into this flow later without changing the page structure.",
    },
    {
      title: "Secure Checkout",
      description:
        "Cart and checkout foundations are already prepared for safer future commerce expansion.",
    },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
        <Navbar />

        <main className="app-shell flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <PageState
              eyebrow="Loading"
              title="Loading product..."
              message="Please wait while we prepare the product details."
            />
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
        <Navbar />

        <main className="app-shell flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <PageState
              eyebrow="Error"
              title="Something went wrong"
              message={errorMessage}
              tone="error"
            />
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
        <Navbar />

        <main className="app-shell flex flex-1 items-center justify-center px-4 py-12">
          <div className="w-full max-w-md">
            <PageState
              eyebrow="Empty State"
              title="Product not found"
              message="The product you are looking for does not exist or may have been removed."
              actionLabel="Back to Products"
              actionTo="/products"
            />
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <Navbar />

      <main className="page-main px-4 py-8 md:px-6 md:py-12 lg:px-8">
        <div>
          <Link
            to="/products"
            className="secondary-button mb-6 px-4 py-2.5"
          >
            ← Back to Products
          </Link>

          <div className="surface-card grid grid-cols-1 gap-6 p-4 sm:p-6 md:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="space-y-5">
              <div className="rounded-[28px] border border-[#e5e5e7] bg-[#f8f8fa] p-4 sm:p-6">
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                  <span className="chip border-[#d8e5f5] bg-[#eaf3ff] text-[#0071e3]">Product View</span>
                  <span className="text-sm text-[#6e6e73]">Frontend-ready preview</span>
                </div>

                <div className="flex min-h-[260px] items-center justify-center rounded-[24px] bg-white p-4 shadow-[0_10px_24px_rgba(15,23,42,0.04)] sm:min-h-[340px] md:min-h-[460px]">
                  <img
                    src={productImage}
                    alt={productName}
                    onError={handleProductImageError}
                    className="max-h-[460px] w-full object-contain"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="pastel-blue-surface rounded-2xl p-5">
                  <p className="eyebrow">
                    Product Highlights
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-[#6e6e73]">
                    <li>Clear product identity for faster evaluation.</li>
                    <li>Safe stock and pricing display for catalog browsing.</li>
                    <li>Built to support future commerce and backend flows.</li>
                  </ul>
                </div>

                <div className="pastel-lavender-surface rounded-2xl p-5">
                  <p className="eyebrow">
                    Buying Support
                  </p>
                  <div className="mt-3 space-y-3 text-sm leading-6 text-[#6e6e73]">
                    <p>Fast product discovery with simple actions for cart and wishlist.</p>
                    <p>Shipping estimates, support notes, and richer commerce details can expand here later.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip">
                  {productBrand}
                </span>
                <span className="chip">
                  {productCategory}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-[#1d1d1f] md:text-5xl">
                {productName}
              </h1>

              <p className="mt-4 text-lg font-medium text-[#6e6e73]">
                {productBrand} • <span className="capitalize">{productCategory}</span>
              </p>

              <p className="mt-5 text-3xl font-semibold text-[#0071e3] md:text-4xl">
                {productPrice !== null ? `₹${productPrice}` : "Price on request"}
              </p>

              <div
                className={`status-chip mt-4 w-fit ${availability.tone}`}
              >
                {availability.label}
              </div>

              <div className="mt-6 rounded-3xl border border-[#e5e5e7] bg-[#fbfbfc] p-5">
                <p className="eyebrow">Overview</p>
                <p className="muted-copy mt-3">
                  {productDescription}
                </p>
              </div>

              <div className="mt-6 rounded-3xl border border-[#e5e5e7] bg-white p-5 shadow-[0_10px_24px_rgba(15,23,42,0.04)]">
                <p className="eyebrow">Actions</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#1d1d1f]">
                  Ready to move forward?
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                  Add this product to your cart or save it to your wishlist for later comparison.
                </p>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="primary-button"
                  >
                    Add to Cart
                  </button>
                  <Link
                    to="/cart"
                    className="secondary-button"
                  >
                    View Cart
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlistItem(product)}
                    className={`min-h-[44px] rounded-xl border px-5 py-3 text-sm font-semibold transition ${
                      savedToWishlist
                        ? "border-[#b9d9fb] bg-[#eef6ff] text-[#0071e3]"
                        : "border-[#e5e5e7] bg-white text-[#1d1d1f] hover:bg-[#f8f8fa]"
                    }`}
                  >
                    {savedToWishlist ? "Remove from Wishlist" : "Save to Wishlist"}
                  </button>
                  <button
                    type="button"
                    onClick={() => addToEnquiry(product)}
                    className="secondary-button"
                  >
                    Add to Enquiry
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {assuranceItems.map((item, index) => (
                  <div
                    key={item.title}
                    className={`rounded-2xl p-5 ${
                      index === 0
                        ? "pastel-green-surface"
                        : index === 1
                          ? "pastel-blue-surface"
                          : "pastel-lavender-surface"
                    }`}
                  >
                    <h2 className="text-lg font-semibold text-[#1d1d1f]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-3xl border border-[#e5e5e7] bg-white p-5">
                <div className="mb-4">
                  <p className="eyebrow">Product Details</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#1d1d1f]">
                    Specification Summary
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {detailItems.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#e5e5e7] bg-[#f8f8fa] p-4"
                    >
                      <p className="eyebrow">{item.label}</p>
                      <p className="mt-2 text-sm font-medium capitalize text-[#1d1d1f]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 rounded-2xl border border-[#e5e5e7] bg-[#f8f8fa] p-4">
                  <p className="eyebrow">Description</p>
                  <p className="mt-2 text-sm leading-7 text-[#6e6e73]">
                    {productDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {relatedProducts.length > 0 && (
            <section className="mt-12 border-t border-[#e5e5e7] pt-10">
              <div className="mb-6">
                <p className="eyebrow">
                  More to Explore
                </p>
                <h2 className="section-heading text-2xl sm:text-[30px]">
                  Related Products
                </h2>
                <p className="muted-copy mt-2 text-sm">
                  Explore a few more products from the same category in the
                  current catalog.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard
                    key={relatedProduct.slug || relatedProduct.id}
                    product={relatedProduct}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetailPage;
