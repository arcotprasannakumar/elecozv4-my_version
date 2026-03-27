import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageState from "../components/PageState";
import { useWishlist } from "../context/WishlistContext";
import { getProductImage, handleProductImageError } from "../utils/imageUtils";

function WishlistPage() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const [displayItems, setDisplayItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadWishlistPageData = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        await new Promise((resolve) => {
          setTimeout(resolve, 150);
        });

        if (!isMounted) {
          return;
        }

        setDisplayItems(Array.isArray(wishlistItems) ? wishlistItems : []);
      } catch {
        if (!isMounted) {
          return;
        }

        setDisplayItems([]);
        setErrorMessage("We couldn't load your wishlist right now. Please try again.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadWishlistPageData();

    return () => {
      isMounted = false;
    };
  }, [wishlistItems]);

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <Navbar />

      <main className="page-main py-8 md:py-12">
        <div className="page-header">
          <p className="eyebrow">
            Wishlist
          </p>
          <h1 className="page-heading text-3xl sm:text-[38px]">
            Saved Favorites
          </h1>
          <p className="muted-copy mt-2">
            Keep track of products you may want to revisit later.
          </p>
          {displayItems.length > 0 && !isLoading && !errorMessage && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="chip">{displayItems.length} saved products</div>
              <div className="chip">Ready to revisit anytime</div>
            </div>
          )}
        </div>

        {isLoading ? (
          <PageState
            eyebrow="Loading"
            title="Loading wishlist..."
            message="Please wait while we load your saved products."
          />
        ) : errorMessage ? (
          <PageState
            eyebrow="Error"
            title="Something went wrong"
            message={errorMessage}
            tone="error"
          />
        ) : displayItems.length === 0 ? (
          <div>
            <PageState
              eyebrow="Empty State"
              title="Your wishlist is empty"
              message="Save products from the catalog to quickly revisit them later."
            />
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/products"
                className="primary-button"
              >
                Explore Products
              </Link>
              <Link
                to="/cart"
                className="secondary-button"
              >
                View Cart
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-4">
            {displayItems.map((item) => {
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
                      <p className="eyebrow">
                        {item.brand || "Unknown Brand"}
                      </p>
                      <h2 className="mt-2 text-xl font-semibold text-[#1d1d1f]">
                        {itemName}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                        Saved for quick comparison and easy return to the product detail page.
                      </p>
                      <p className="mt-2 text-base font-semibold text-[#0071e3]">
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
                          onClick={() => removeFromWishlist(item.id)}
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
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default WishlistPage;
