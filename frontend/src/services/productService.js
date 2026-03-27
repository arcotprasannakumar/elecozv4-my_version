import { products } from "../data/products";
import { ensureArray, simulateAsync } from "./serviceUtils";

export function getAllProducts() {
  // Replace this with API call later.
  return ensureArray(products);
}

export function getProductBySlug(slug) {
  // Replace this with API call later.
  return getAllProducts().find((product) => product?.slug === slug) || null;
}

export function getProductsByCategory(category) {
  // Replace this with API call later.
  if (!category) {
    return getAllProducts();
  }

  return getAllProducts().filter((product) => product?.category === category);
}

export function searchProducts(query) {
  // Replace this with API call later.
  const normalizedQuery = typeof query === "string" ? query.toLowerCase().trim() : "";

  if (!normalizedQuery) {
    return getAllProducts();
  }

  return getAllProducts().filter((product) => {
    const productName = product?.name?.toLowerCase() || "";
    const productBrand = product?.brand?.toLowerCase() || "";
    const productCategory = product?.category?.toLowerCase() || "";

    return (
      productName.includes(normalizedQuery) ||
      productBrand.includes(normalizedQuery) ||
      productCategory.includes(normalizedQuery)
    );
  });
}

export async function getAllProductsAsync() {
  // Replace this with API call later.
  return simulateAsync(getAllProducts());
}

export async function getProductBySlugAsync(slug) {
  // Replace this with API call later.
  return simulateAsync(getProductBySlug(slug));
}

export async function getProductsByCategoryAsync(category) {
  // Replace this with API call later.
  return simulateAsync(getProductsByCategory(category));
}

export async function searchProductsAsync(query) {
  // Replace this with API call later.
  return simulateAsync(searchProducts(query));
}
