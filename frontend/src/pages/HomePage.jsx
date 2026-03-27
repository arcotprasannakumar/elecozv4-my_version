import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageState from "../components/PageState";
import ProductCard from "../components/ProductCard";
import { getAllCategoriesAsync } from "../services/categoryService";
import { getAllProductsAsync } from "../services/productService";

function HomePage() {
  const [safeCategories, setSafeCategories] = useState([]);
  const [safeProducts, setSafeProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const featuredProducts = safeProducts.slice(0, 4);
  const topDeals = safeProducts.slice(0, 6);
  const topDealBadges = {
    "digital-clamp-meter": "Deal",
    "multifunction-power-meter": "-15%",
    "3-pole-mccb-100a": "Deal",
    "touch-control-switch-panel": "-20%",
    "industrial-flexible-cable-3-core": "Deal",
    "armoured-power-cable-10-sqmm": "-12%",
  };
  const featuredBrands = Array.from(
    new Set(
      safeProducts
        .map((product) => product?.brand)
        .filter((brand) => typeof brand === "string" && brand.trim() !== "")
    )
  ).slice(0, 6);
  const highlightCategory = safeCategories.find(
    (category) => category?.slug === "meters"
  );
  const highlightProducts = safeProducts
    .filter((product) => product?.category === highlightCategory?.slug)
    .slice(0, 4);
  const trustHighlights = [
    {
      icon: "FD",
      title: "Fast Delivery",
      description: "Reliable dispatch support for urgent electrical sourcing needs.",
    },
    {
      icon: "QP",
      title: "Quality Products",
      description: "Trusted brands and practical catalog coverage for everyday projects.",
    },
    {
      icon: "SC",
      title: "Secure Checkout",
      description: "A clean frontend foundation prepared for safer commerce flows later.",
    },
  ];

  useEffect(() => {
    let isMounted = true;

    const loadHomePageData = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const [categoriesData, productsData] = await Promise.all([
          getAllCategoriesAsync(),
          getAllProductsAsync(),
        ]);

        if (!isMounted) {
          return;
        }

        setSafeCategories(Array.isArray(categoriesData) ? categoriesData : []);
        setSafeProducts(Array.isArray(productsData) ? productsData : []);
      } catch {
        if (!isMounted) {
          return;
        }

        setSafeCategories([]);
        setSafeProducts([]);
        setErrorMessage("We couldn't load the storefront right now. Please try again.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadHomePageData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Navbar />

      <main>
        {isLoading ? (
          <section className="page-section">
            <PageState
              eyebrow="Loading"
              title="Loading storefront..."
              message="Please wait while we prepare categories, featured products, and current deals."
            />
          </section>
        ) : errorMessage ? (
          <section className="page-section">
            <PageState
              eyebrow="Error"
              title="Something went wrong"
              message={errorMessage}
              tone="error"
              actionLabel="Browse Products Instead"
              actionTo="/products"
              actionVariant="secondary"
            />
          </section>
        ) : (
          <>
        {/* Hero */}
        <section className="page-section md:py-14 lg:py-16">
          <div className="hero-panel overflow-hidden rounded-[28px] border border-[#e5e5e7] px-5 py-10 shadow-[0_16px_40px_rgba(15,23,42,0.05)] sm:px-8 sm:py-12 lg:rounded-[32px] lg:px-14">
            <div className="max-w-3xl">
              <p className="eyebrow">
                Electronics Store
              </p>

              <h1 className="page-heading mt-4 max-w-2xl">
                Discover quality electrical and electronic products.
              </h1>

              <p className="muted-copy mt-5 max-w-2xl sm:text-lg">
                Browse meters, breakers, switches, cables, and more with a clean,
                modern ecommerce experience built step by step.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/products"
                  className="primary-button px-6"
                >
                  Shop Now
                </Link>

                <Link
                  to="/products?category=meters"
                  className="secondary-button px-6"
                >
                  Explore Meters
                </Link>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
                <div className="soft-inset-card px-4 py-4">
                  <p className="eyebrow">Catalog</p>
                  <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#1d1d1f]">
                    12+
                  </p>
                  <p className="mt-1 text-sm text-[#6e6e73]">
                    Practical products ready for browsing and demo shopping.
                  </p>
                </div>
                <div className="soft-inset-card pastel-blue-surface px-4 py-4">
                  <p className="eyebrow">Categories</p>
                  <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#1d1d1f]">
                    4
                  </p>
                  <p className="mt-1 text-sm text-[#6e6e73]">
                    Meters, breakers, switches, and cables in one place.
                  </p>
                </div>
                <div className="soft-inset-card pastel-lavender-surface px-4 py-4">
                  <p className="eyebrow">Brands</p>
                  <p className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#1d1d1f]">
                    Premium
                  </p>
                  <p className="mt-1 text-sm text-[#6e6e73]">
                    Trusted names suited for electrical and industrial sourcing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="page-section">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                Browse
              </p>
              <h2 className="section-heading">
                Shop by Category
              </h2>
              <p className="muted-copy mt-2 text-sm">
                Quickly jump into a category and start browsing.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {safeCategories.map((category, index) => (
              <Link
                key={category.slug}
                to={`/products?category=${category.slug}`}
                className={`surface-card surface-card-hover group p-6 ${
                  index % 3 === 0
                    ? "bg-[#fcfcfd]"
                    : index % 3 === 1
                      ? "pastel-blue-surface"
                      : "pastel-lavender-surface"
                }`}
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <p className="eyebrow">
                      Category
                    </p>

                    <h3 className="mt-3 text-xl font-semibold text-[#1d1d1f]">
                      {category.name}
                    </h3>

                    <p className="muted-copy mt-2 text-sm">
                      Browse {category.name.toLowerCase()} products with quick
                      filtering and a clean product view.
                    </p>
                  </div>

                  <div className="text-link mt-6 transition group-hover:translate-x-1">
                    Browse Category →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {topDeals.length > 0 ? (
        <section className="page-section">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                Best Offers
              </p>
              <h2 className="section-heading">
                Top Deals
              </h2>
              <p className="muted-copy mt-2 text-sm">
                A curated set of popular picks and offer-driven products from the catalog.
              </p>
            </div>

            <Link
              to="/products"
              className="text-link"
            >
              Shop Deals
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:gap-6">
            {topDeals.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                badge={topDealBadges[product.slug] || "Deal"}
              />
            ))}
          </div>
        </section>
        ) : null}

        {/* Featured Products */}
        {featuredProducts.length > 0 ? (
        <section className="page-section">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">
                Catalog
              </p>
              <h2 className="section-heading">
                Featured Products
              </h2>
              <p className="muted-copy mt-2 text-sm">
                A few highlighted products from our dummy catalog.
              </p>
            </div>

            <Link
              to="/products"
              className="text-link"
            >
              View All
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </section>
        ) : null}

        {featuredBrands.length > 0 ? (
        <section className="page-section">
          <div className="mb-6">
            <p className="eyebrow">
              Brands
            </p>
            <h2 className="section-heading">
              Shop by Brand
            </h2>
            <p className="muted-copy mt-2 text-sm">
              Jump into trusted brands and narrow the catalog with one click.
            </p>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {featuredBrands.map((brand) => (
              <Link
                key={brand}
                to={`/products?search=${encodeURIComponent(brand)}`}
                className="secondary-button min-w-fit whitespace-nowrap border-[#e4d9f2] bg-[#f3eaff] px-5 text-[#5c4f86] hover:bg-[#eee2ff]"
              >
                {brand}
              </Link>
            ))}
          </div>
        </section>
        ) : null}

        {highlightCategory && highlightProducts.length > 0 && (
          <section className="page-section">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow">
                  Category Highlight
                </p>
                <h2 className="section-heading">
                  Industrial Equipment
                </h2>
                <p className="muted-copy mt-2 text-sm">
                  Explore a focused selection from our {highlightCategory.name.toLowerCase()} range.
                </p>
              </div>

              <Link
                to={`/products?category=${highlightCategory.slug}`}
                className="text-link"
              >
                View All
              </Link>
            </div>

            <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
              <div className="hero-panel pastel-blue-surface rounded-[28px] px-6 py-8 shadow-[0_12px_36px_rgba(15,23,42,0.05)] sm:px-8">
                <p className="eyebrow">
                  {highlightCategory.name}
                </p>
                <h3 className="mt-3 text-[30px] font-semibold tracking-[-0.05em] text-[#1d1d1f]">
                  Monitoring tools built for dependable electrical workflows.
                </h3>
                <p className="muted-copy mt-4">
                  From clamp meters to smart energy monitoring, this category is a practical starting point for industrial and commercial use cases.
                </p>
                <Link
                  to={`/products?category=${highlightCategory.slug}`}
                  className="primary-button mt-6"
                >
                  Browse {highlightCategory.name}
                </Link>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {highlightProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="page-section pb-16">
          <div className="mb-6">
            <p className="eyebrow">
              Why Eleczo
            </p>
            <h2 className="section-heading">
              Why Choose Us
            </h2>
            <p className="muted-copy mt-2 text-sm">
              Built to keep product discovery simple, dependable, and ready for real ecommerce growth.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
            {trustHighlights.map((item, index) => (
              <div
                key={item.title}
                className={`surface-card p-6 ${
                  index === 0
                    ? "pastel-blue-surface"
                    : index === 1
                      ? "pastel-green-surface"
                      : "pastel-lavender-surface"
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/85 text-sm font-semibold text-[#0071e3]">
                  {item.icon}
                </div>
                <h3 className="mt-5 text-xl font-semibold text-[#1d1d1f]">
                  {item.title}
                </h3>
                <p className="muted-copy mt-3 text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
