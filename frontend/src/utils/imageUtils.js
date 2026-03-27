export const PRODUCT_PLACEHOLDER_IMAGE = "/images/product-placeholder.svg";

export function getProductImage(image) {
  return typeof image === "string" && image.trim() !== ""
    ? image
    : PRODUCT_PLACEHOLDER_IMAGE;
}

export function handleProductImageError(event) {
  if (event.currentTarget.src.endsWith(PRODUCT_PLACEHOLDER_IMAGE)) {
    return;
  }

  event.currentTarget.src = PRODUCT_PLACEHOLDER_IMAGE;
}
