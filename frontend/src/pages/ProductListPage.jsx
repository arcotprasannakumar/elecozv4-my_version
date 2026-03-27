import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageState from "../components/PageState";
import ShopSidebar from "../components/ShopSidebar";
import ProductCard from "../components/ProductCard";
import { getAllCategoriesAsync } from "../services/categoryService";
import {
  getAllProductsAsync,
  getProductsByCategoryAsync,
  searchProductsAsync,
} from "../services/productService";

function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [safeCategories, setSafeCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [sortOption, setSortOption] = useState("featured");

  const selectedCategory = searchParams.get("category") || "all";
  const searchTerm = searchParams.get("search") || "";
  const selectedCategoryLabel =
    safeCategories.find((category) => category.slug === selectedCategory)?.name ||
    "All Categories";

  const updateParams = ({ category, search }) => {
    const nextParams = new URLSearchParams();

    if (category && category !== "all") {
      nextParams.set("category", category);
    }

    if (search && search.trim() !== "") {
      nextParams.set("search", search.trim());
    }

    setSearchParams(nextParams);
  };

  const handleCategoryChange = (categorySlug) => {
    updateParams({
      category: categorySlug,
      search: searchTerm,
    });
  };

  const handleSearchChange = (e) => {
    updateParams({
      category: selectedCategory,
      search: e.target.value,
    });
  };

  const handleClearFilters = () => {
    setSearchParams({});
  };

  useEffect(() => {
    let isMounted = true;

    const loadProductsPageData = async () => {
      setIsLoading(true);
      setErrorMessage("");

      try {
        const categoriesData = await getAllCategoriesAsync();
        let productsData = [];

        if (searchTerm.trim()) {
          productsData = await searchProductsAsync(searchTerm);

          if (selectedCategory !== "all") {
            productsData = productsData.filter(
              (product) => product?.category === selectedCategory
            );
          }
        } else if (selectedCategory !== "all") {
          productsData = await getProductsByCategoryAsync(selectedCategory);
        } else {
          productsData = await getAllProductsAsync();
        }

        if (!isMounted) {
          return;
        }

        setSafeCategories(Array.isArray(categoriesData) ? categoriesData : []);
        setFilteredProducts(Array.isArray(productsData) ? productsData : []);
      } catch {
        if (!isMounted) {
          return;
        }

        setSafeCategories([]);
        setFilteredProducts([]);
        setErrorMessage("We couldn't load products right now. Please try again.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadProductsPageData();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory, searchTerm]);

  const sortedProducts = useMemo(() => {
    const productsToSort = Array.isArray(filteredProducts) ? [...filteredProducts] : [];

    if (sortOption === "price-low-high") {
      return productsToSort.sort((a, b) => {
        const priceA = typeof a?.price === "number" ? a.price : Number.MAX_SAFE_INTEGER;
        const priceB = typeof b?.price === "number" ? b.price : Number.MAX_SAFE_INTEGER;
        return priceA - priceB;
      });
    }

    if (sortOption === "price-high-low") {
      return productsToSort.sort((a, b) => {
        const priceA = typeof a?.price === "number" ? a.price : -1;
        const priceB = typeof b?.price === "number" ? b.price : -1;
        return priceB - priceA;
      });
    }

    return productsToSort;
  }, [filteredProducts, sortOption]);

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Navbar searchTerm={searchTerm} />

      <main className="page-main">
        <div className="page-header">
          <p className="eyebrow">
            Catalog
          </p>
          <h1 className="page-heading text-3xl sm:text-[38px]">All Products</h1>
          <p className="muted-copy mt-2">
            Browse electronics by category and search products easily.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="chip">
              {isLoading ? "Loading products" : `${sortedProducts.length} Products`}
            </div>
            <div className="chip">
              {selectedCategoryLabel}
            </div>
            {searchTerm ? (
              <div className="chip normal-case tracking-normal">
                Search: {searchTerm}
              </div>
            ) : null}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-8">
          <ShopSidebar
            categories={safeCategories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
          />

          <div>
            <div className="elevated-panel mb-6 p-4 sm:p-5">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                <div className="flex-1">
                  <p className="eyebrow">Search & Filter</p>
                  <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#1d1d1f]">
                    Refine Your Browse
                  </h2>
                  <p className="mt-2 text-sm text-[#6e6e73]">
                    Search by product name, brand, or category while keeping the current URL-based filters intact.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_180px] xl:min-w-[520px]">
                  <input
                    type="text"
                    placeholder="Search by name, brand, or category"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    className="input-field"
                    disabled={isLoading}
                  />

                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value)}
                    className="input-field"
                    disabled={isLoading}
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {(searchTerm || selectedCategory !== "all") && (
                <div className="mt-4 flex flex-col gap-3 border-t border-[#e5e5e7] pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-[#6e6e73]">
                    Active filters are applied to the current catalog results.
                  </p>
                  <button
                    onClick={handleClearFilters}
                    className="secondary-button w-full sm:w-auto sm:shrink-0"
                    disabled={isLoading}
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              <div className="pastel-green-surface mt-4 rounded-2xl px-4 py-4">
                <p className="text-sm font-semibold text-[#1d1d1f]">
                  Browsing note
                </p>
                <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                  Use category and search together for a faster, more focused catalog experience.
                </p>
              </div>
            </div>

            {isLoading ? (
              <PageState
                eyebrow="Loading"
                title="Loading products..."
                message="Please wait while we prepare the catalog."
              />
            ) : errorMessage ? (
              <PageState
                eyebrow="Error"
                title="Something went wrong"
                message={errorMessage}
                tone="error"
              />
            ) : sortedProducts.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:gap-6">
                {sortedProducts.map((product, index) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    badge={index === 0 ? "Popular" : undefined}
                  />
                ))}
              </div>
            ) : (
              <PageState
                eyebrow="Empty State"
                title="No products found"
                message="Try changing the category or search text."
                actionLabel="Reset Filters"
                onAction={handleClearFilters}
                actionVariant="secondary"
              />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default ProductListPage;
