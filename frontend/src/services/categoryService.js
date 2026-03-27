import { categories } from "../data/categories";
import { ensureArray, simulateAsync } from "./serviceUtils";

export function getAllCategories() {
  // Replace this with API call later.
  return ensureArray(categories);
}

export async function getAllCategoriesAsync() {
  // Replace this with API call later.
  return simulateAsync(getAllCategories());
}
