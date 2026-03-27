function ShopSidebar({
  categories = [],
  selectedCategory = "all",
  onSelectCategory,
}) {
  return (
    <aside className="elevated-panel p-4 sm:p-5">
      <div className="mb-5 border-b border-[#e5e5e7] pb-4">
        <p className="eyebrow">
          Filters
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#1d1d1f]">
          Categories
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
          Choose a category to narrow the catalog instantly.
        </p>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-[#1d1d1f]">
          Browse by Type
        </p>
        <span className="text-xs font-medium text-[#6e6e73]">
          {categories.length + 1} options
        </span>
      </div>

      <div className="grid gap-2 sm:block sm:space-y-2">
        <button
          type="button"
          onClick={() => onSelectCategory?.("all")}
          className={`min-h-[46px] w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
            selectedCategory === "all"
              ? "border-[#0071e3] bg-[#0071e3] text-white shadow-sm"
              : "border-[#e5e5e7] bg-[#f8f8fa] text-[#1d1d1f] hover:bg-white"
          }`}
        >
          <span className="block">All Products</span>
          <span
            className={`mt-1 block text-xs ${
              selectedCategory === "all" ? "text-white/80" : "text-[#6e6e73]"
            }`}
          >
            Explore the full catalog
          </span>
        </button>

        {categories.map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => onSelectCategory?.(category.slug)}
            className={`min-h-[46px] w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${
              selectedCategory === category.slug
                ? "border-[#0071e3] bg-[#0071e3] text-white shadow-sm"
                : "border-[#e5e5e7] bg-[#f8f8fa] text-[#1d1d1f] hover:bg-white"
            }`}
          >
            <span className="block">{category.name}</span>
            <span
              className={`mt-1 block text-xs ${
                selectedCategory === category.slug
                  ? "text-white/80"
                  : "text-[#6e6e73]"
              }`}
            >
              View matching products
            </span>
          </button>
        ))}
      </div>

      <div className="pastel-blue-surface mt-5 rounded-2xl px-4 py-4">
        <p className="text-sm font-semibold text-[#1d1d1f]">
          Quick tip
        </p>
        <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
          Use the search box to combine brand, category, and product-name filtering.
        </p>
      </div>
    </aside>
  );
}

export default ShopSidebar;
