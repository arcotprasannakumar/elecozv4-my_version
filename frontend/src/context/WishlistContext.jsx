/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useToast } from "./ToastContext";
import { getProductImage } from "../utils/imageUtils";

const WishlistContext = createContext(null);
const WISHLIST_STORAGE_KEY = "wishlistItems";

const loadWishlistItems = () => {
  try {
    const storedWishlistItems = localStorage.getItem(WISHLIST_STORAGE_KEY);

    if (!storedWishlistItems) {
      return [];
    }

    const parsedWishlistItems = JSON.parse(storedWishlistItems);
    return Array.isArray(parsedWishlistItems) ? parsedWishlistItems : [];
  } catch {
    return [];
  }
};

export function WishlistProvider({ children }) {
  const { showToast } = useToast();
  const [wishlistItems, setWishlistItems] = useState(loadWishlistItems);

  const toggleWishlistItem = (product) => {
    if (!product) {
      return;
    }

    setWishlistItems((currentItems) => {
      const alreadyExists = currentItems.some((item) => item.id === product.id);

      if (alreadyExists) {
        showToast("Removed from wishlist");
        return currentItems.filter((item) => item.id !== product.id);
      }

      showToast("Saved to wishlist");
      return [
        ...currentItems,
        {
          id: product.id,
          slug: product.slug || "",
          name: product.name || "Unnamed Product",
          brand: product.brand || "Unknown Brand",
          price: typeof product.price === "number" ? product.price : null,
          image:
            getProductImage(product.image),
        },
      ];
    });
  };

  const removeFromWishlist = (productId) => {
    showToast("Removed from wishlist");
    setWishlistItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const isInWishlist = (productId) =>
    wishlistItems.some((item) => item.id === productId);

  const wishlistCount = useMemo(() => wishlistItems.length, [wishlistItems]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
    } catch {
      // Ignore storage write errors and keep in-memory wishlist state working.
    }
  }, [wishlistItems]);

  const value = {
    wishlistItems,
    wishlistCount,
    toggleWishlistItem,
    removeFromWishlist,
    isInWishlist,
  };

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }

  return context;
}
