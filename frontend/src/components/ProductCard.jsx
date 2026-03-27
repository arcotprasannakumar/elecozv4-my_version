import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useEnquiry } from "../context/EnquiryContext";
import { useWishlist } from "../context/WishlistContext";
import { getProductImage, handleProductImageError } from "../utils/imageUtils";

function ProductCard({ product, badge }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToEnquiry } = useEnquiry();
  const { isInWishlist, toggleWishlistItem } = useWishlist();

  if (!product) {
    return null;
  }

  const productSlug = product.slug || "";
  const productName = product.name || "Unnamed Product";
  const productBrand = product.brand || "Unknown Brand";
  const productCategory = product.category || "uncategorized";
  const productPrice = product.price ?? "N/A";
  const productImage = getProductImage(product.image);
  const productId = product.id;
  const savedToWishlist = productId ? isInWishlist(productId) : false;
  const availabilityTone =
    typeof product?.stock === "string" && product.stock.toLowerCase().includes("out")
      ? "text-[#b42318]"
      : "text-[#6e6e73]";

  const handleAddToEnquiry = (event) => {
    event.preventDefault();
    event.stopPropagation();
    addToEnquiry(product);
    navigate("/enquiry");
  };

  return (
    <article className="surface-card surface-card-hover overflow-hidden">
      <Link
        to={productSlug ? `/product/${productSlug}` : "/products"}
        className="group block"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-[#f7f7f8]">
          {badge ? (
            <div className="absolute left-4 top-4 z-10 rounded-full border border-[#d8e5f5] bg-white/92 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0071e3] shadow-sm backdrop-blur">
              {badge}
            </div>
          ) : null}
          <img
            src={productImage}
            alt={productName}
            onError={handleProductImageError}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="p-5 pb-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <p className="eyebrow">
              {productBrand}
            </p>
            <span className={`text-xs font-medium ${availabilityTone}`}>
              {product?.stock || "Availability on request"}
            </span>
          </div>

          <h3 className="mt-2 line-clamp-2 text-lg font-semibold text-[#1d1d1f]">
            {productName}
          </h3>

          <p className="mt-2 text-sm text-[#6e6e73] capitalize">
            Category: {productCategory}
          </p>

          <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#6e6e73]">
            {product?.description || "Product details are available on the detail page."}
          </p>
        </div>
      </Link>

      <div className="px-5 pb-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <span className="text-xl font-semibold text-[#1d1d1f]">
            {productPrice === "N/A" ? productPrice : `₹${productPrice}`}
          </span>

          <Link
            to={productSlug ? `/product/${productSlug}` : "/products"}
            className="text-link"
          >
            View Details
          </Link>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          className="primary-button mt-4 w-full px-4 py-3"
        >
          Add to Cart
        </button>

        <button
          type="button"
          onClick={handleAddToEnquiry}
          className="secondary-button mt-3 w-full px-4 py-3"
        >
          Add to Enquiry
        </button>

        <button
          type="button"
          onClick={() => toggleWishlistItem(product)}
          className={`mt-3 w-full rounded-xl border px-4 py-3 text-sm font-semibold transition ${
            savedToWishlist
              ? "border-[#b9d9fb] bg-[#eef6ff] text-[#0071e3]"
              : "border-[#e5e5e7] bg-white text-[#1d1d1f] hover:bg-[#f8f8fa]"
          }`}
        >
          {savedToWishlist ? "Remove from Wishlist" : "Save to Wishlist"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
