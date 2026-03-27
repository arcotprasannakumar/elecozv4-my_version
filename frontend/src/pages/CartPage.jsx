import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageState from "../components/PageState";
import { useCart } from "../context/CartContext";
import { getProductImage, handleProductImageError } from "../utils/imageUtils";

function CartPage() {
  const {
    cartItems,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const totalItems = cartItems.reduce(
    (total, item) => total + (typeof item.quantity === "number" ? item.quantity : 0),
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <Navbar />

      <main className="page-main py-8 md:py-12">
        <div className="page-header-row">
          <div>
            <p className="eyebrow">
              Cart
            </p>
            <h1 className="page-heading text-3xl sm:text-[38px]">
              Your Cart
            </h1>
            <p className="muted-copy mt-2">
              Review your selected products before moving to future checkout steps.
            </p>
            {cartItems.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <div className="chip">{totalItems} items selected</div>
                <div className="chip">Subtotal ₹{subtotal}</div>
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="secondary-button px-4 py-2.5"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <div>
            <PageState
              eyebrow="Empty State"
              title="Your cart is empty"
              message="Add products from the catalog to start building your order."
            />
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/products"
                className="primary-button"
              >
                Continue Shopping
              </Link>
              <Link
                to="/wishlist"
                className="secondary-button"
              >
                View Wishlist
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1.45fr_0.55fr] lg:gap-8">
            <section className="space-y-4">
              {cartItems.map((item) => {
                const itemName = item.name || "Unnamed Product";
                const itemImage = getProductImage(item.image);
                const itemPrice = typeof item.price === "number" ? item.price : 0;
                const itemTotal = itemPrice * item.quantity;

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

                    <div className="flex flex-col gap-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="eyebrow">
                            {item.brand || "Unknown Brand"}
                          </p>
                          <h2 className="mt-2 text-xl font-semibold text-[#1d1d1f]">
                            {itemName}
                          </h2>
                          <p className="mt-2 text-sm text-[#6e6e73] capitalize">
                            Category: {item.category || "uncategorized"}
                          </p>
                          <p className="mt-3 text-base font-semibold text-[#0071e3]">
                            ₹{itemPrice}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-[#e5e5e7] bg-[#f8f8fa] px-4 py-3 text-left sm:min-w-[132px] sm:text-right">
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                            Line Total
                          </p>
                          <p className="mt-2 text-xl font-semibold text-[#1d1d1f]">
                            ₹{itemTotal}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-3 rounded-2xl border border-[#e5e5e7] bg-[#fbfbfc] p-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                            Quantity
                          </p>
                          <div className="mt-2 inline-flex items-center rounded-xl border border-[#e5e5e7] bg-white">
                            <button
                              type="button"
                              onClick={() => decreaseQuantity(item.id)}
                              className="min-h-[44px] px-4 py-2 text-sm font-semibold text-[#1d1d1f] transition hover:bg-[#f8f8fa]"
                            >
                              -
                            </button>
                            <span className="min-w-10 px-3 text-center text-sm font-semibold text-[#1d1d1f]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => increaseQuantity(item.id)}
                              className="min-h-[44px] px-4 py-2 text-sm font-semibold text-[#1d1d1f] transition hover:bg-[#f8f8fa]"
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.id)}
                            className="secondary-button w-full px-4 py-2 sm:w-auto"
                          >
                            Remove
                          </button>

                          <Link
                            to={item.slug ? `/product/${item.slug}` : "/products"}
                            className="text-link"
                          >
                            View Product
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>

            <aside className="elevated-panel h-fit p-5 sm:p-6 lg:sticky lg:top-28">
              <p className="eyebrow">
                Summary
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#1d1d1f]">
                Order Summary
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                A simple overview of your selected products before future checkout steps are connected.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm text-[#6e6e73]">
                  <span>Items</span>
                  <span>{totalItems}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#6e6e73]">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-[#6e6e73]">
                  <span>Shipping</span>
                  <span>Calculated later</span>
                </div>
                <div className="border-t border-[#e5e5e7] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-base font-semibold text-[#1d1d1f]">
                      Total
                    </span>
                    <span className="text-2xl font-semibold text-[#0071e3]">
                      ₹{subtotal}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="primary-button mt-6 w-full"
              >
                Proceed to Checkout
              </button>

              <Link
                to="/products"
                className="secondary-button mt-3 w-full"
              >
                Continue Shopping
              </Link>

              <p className="pastel-blue-surface mt-6 rounded-2xl px-4 py-4 text-sm leading-6 text-[#6e6e73]">
                Checkout and payment can be connected later. This cart is currently
                a frontend-only foundation for product selection and quantity updates.
              </p>
            </aside>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default CartPage;
