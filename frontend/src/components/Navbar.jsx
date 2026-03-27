import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useEnquiry } from "../context/EnquiryContext";

function NavbarSearchForm({ initialSearchTerm = "" }) {
  const navigate = useNavigate();
  const [localSearchTerm, setLocalSearchTerm] = useState(initialSearchTerm);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmedSearchTerm = localSearchTerm.trim();

    if (trimmedSearchTerm) {
      navigate(`/products?search=${encodeURIComponent(trimmedSearchTerm)}`);
      return;
    }

    navigate("/products");
  };

  return (
    <form
      className="w-full lg:max-w-xl lg:justify-self-center"
      onSubmit={handleSearchSubmit}
    >
      <input
        type="text"
        placeholder="Search products..."
        value={localSearchTerm}
        onChange={(event) => setLocalSearchTerm(event.target.value)}
        className="input-field"
      />
    </form>
  );
}

function Navbar({ searchTerm = "" }) {
  const location = useLocation();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { enquiryCount } = useEnquiry();
  const navLinkClassName = ({ isActive }) =>
    `inline-flex min-h-[44px] items-center justify-center gap-2 border-b-2 px-0.5 py-2 text-sm font-medium transition ${
      isActive
        ? "border-[#0071e3] text-[#0071e3]"
        : "border-transparent text-[#6e6e73] hover:text-[#1d1d1f]"
    }`;

  const renderCount = (count) => {
    if (count <= 0) {
      return null;
    }

    return (
      <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#eef6ff] px-1.5 py-0.5 text-[11px] font-semibold text-[#0071e3]">
        {count}
      </span>
    );
  };

  return (
    <header className="sticky top-0 z-30 bg-[#f5f5f7]/95 backdrop-blur">
      <div className="app-shell py-4">
        <div className="elevated-panel flex flex-col gap-4 px-4 py-4 sm:px-5 lg:grid lg:grid-cols-[auto_minmax(240px,1fr)_auto] lg:items-center lg:gap-6">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="min-w-fit">
              <div className="text-xl font-semibold tracking-[-0.05em] text-[#1d1d1f] sm:text-2xl">
                ELECZO
              </div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-[#6e6e73] sm:text-xs sm:tracking-[0.2em]">
                Electrical Store
              </div>
            </Link>
          </div>

          <NavbarSearchForm
            key={`${location.pathname}:${location.search}`}
            initialSearchTerm={searchTerm}
          />

          <div className="flex flex-col gap-2 lg:items-end">
            <nav className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:gap-x-5 lg:justify-end">
              <NavLink to="/" end className={navLinkClassName}>
                Home
              </NavLink>
              <NavLink to="/products" className={navLinkClassName}>
                Products
              </NavLink>
              <NavLink to="/cart" className={navLinkClassName}>
                {() => (
                  <>
                    <span>Cart</span>
                    {renderCount(cartCount)}
                  </>
                )}
              </NavLink>
              <NavLink to="/wishlist" className={navLinkClassName}>
                {() => (
                  <>
                    <span>Wishlist</span>
                    {renderCount(wishlistCount)}
                  </>
                )}
              </NavLink>
              <NavLink to="/enquiry" className={navLinkClassName}>
                {() => (
                  <>
                    <span>Enquiry</span>
                    {renderCount(enquiryCount)}
                  </>
                )}
              </NavLink>
              <NavLink to="/login" className={navLinkClassName}>
                Login
              </NavLink>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
