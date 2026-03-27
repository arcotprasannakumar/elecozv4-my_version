/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useToast } from "./ToastContext";
import { getProductImage } from "../utils/imageUtils";

const EnquiryContext = createContext(null);
const ENQUIRY_ITEMS_STORAGE_KEY = "enquiryItems";
const SAVED_ENQUIRIES_STORAGE_KEY = "savedEnquiries";

const loadStoredArray = (storageKey) => {
  try {
    const storedValue = localStorage.getItem(storageKey);

    if (!storedValue) {
      return [];
    }

    const parsedValue = JSON.parse(storedValue);
    return Array.isArray(parsedValue) ? parsedValue : [];
  } catch {
    return [];
  }
};

const buildEnquiryItem = (product) => ({
  id: product?.id,
  slug: product?.slug || "",
  name: product?.name || "Unnamed Product",
  brand: product?.brand || "Unknown Brand",
  price: typeof product?.price === "number" ? product.price : null,
  image: getProductImage(product?.image),
  category: product?.category || "uncategorized",
});

export function EnquiryProvider({ children }) {
  const { showToast } = useToast();
  const [enquiryItems, setEnquiryItems] = useState(() =>
    loadStoredArray(ENQUIRY_ITEMS_STORAGE_KEY)
  );
  const [savedEnquiries, setSavedEnquiries] = useState(() =>
    loadStoredArray(SAVED_ENQUIRIES_STORAGE_KEY)
  );

  const addToEnquiry = (product) => {
    if (!product?.id) {
      return;
    }

    setEnquiryItems((currentItems) => {
      const alreadyExists = currentItems.some((item) => item.id === product.id);

      if (alreadyExists) {
        showToast("Already added to enquiry");
        return currentItems;
      }

      showToast("Added to enquiry");
      return [...currentItems, buildEnquiryItem(product)];
    });
  };

  const removeFromEnquiry = (productId) => {
    showToast("Removed from enquiry");
    setEnquiryItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId)
    );
  };

  const clearEnquiry = () => {
    setEnquiryItems([]);
  };

  const submitEnquiry = (customerDetails) => {
    if (!Array.isArray(enquiryItems) || enquiryItems.length === 0) {
      return false;
    }

    const enquiryRecord = {
      enquiryId: `ENQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customer: {
        name: customerDetails?.name?.trim() || "",
        email: customerDetails?.email?.trim() || "",
        phone: customerDetails?.phone?.trim() || "",
        message: customerDetails?.message?.trim() || "",
      },
      items: enquiryItems,
    };

    setSavedEnquiries((currentEnquiries) => [enquiryRecord, ...currentEnquiries]);
    setEnquiryItems([]);
    showToast("Enquiry saved successfully");
    return true;
  };

  const enquiryCount = useMemo(() => enquiryItems.length, [enquiryItems]);

  useEffect(() => {
    try {
      localStorage.setItem(
        ENQUIRY_ITEMS_STORAGE_KEY,
        JSON.stringify(enquiryItems)
      );
    } catch {
      // Ignore storage write errors and keep in-memory enquiry state working.
    }
  }, [enquiryItems]);

  useEffect(() => {
    try {
      localStorage.setItem(
        SAVED_ENQUIRIES_STORAGE_KEY,
        JSON.stringify(savedEnquiries)
      );
    } catch {
      // Ignore storage write errors and keep saved enquiry history working in memory.
    }
  }, [savedEnquiries]);

  const value = {
    enquiryItems,
    enquiryCount,
    savedEnquiries,
    addToEnquiry,
    removeFromEnquiry,
    clearEnquiry,
    submitEnquiry,
  };

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);

  if (!context) {
    throw new Error("useEnquiry must be used within an EnquiryProvider");
  }

  return context;
}
