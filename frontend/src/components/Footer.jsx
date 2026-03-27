function Footer() {
  const footerColumns = [
    {
      title: "About",
      links: ["About Eleczo", "Blog", "Careers", "Contact Us"],
    },
    {
      title: "Help",
      links: ["FAQs", "Payments", "Shipping", "Track Order"],
    },
    {
      title: "Policies",
      links: ["Terms of Use", "Privacy Policy", "Return Policy", "Warranty"],
    },
    {
      title: "Business",
      links: ["Business Account", "Bulk Orders", "Rate Contract", "Support"],
    },
  ];

  return (
    <footer className="mt-14 border-t border-[#e5e5e7]/80 bg-transparent">
      <div className="app-shell py-10">
        <div className="surface-card overflow-hidden bg-white/94 p-8 text-[#1d1d1f] sm:p-10">
          <div className="grid gap-8 border-b border-[#e5e5e7] pb-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
            <div className="max-w-md">
              <p className="eyebrow">
                Eleczo
              </p>
              <h3 className="mt-3 text-[30px] font-semibold tracking-[-0.05em] text-[#1d1d1f]">
                Premium sourcing for industrial electrical products.
              </h3>
              <p className="muted-copy mt-4">
                A cleaner, calmer marketplace experience for switchgears, automation, cabling, and business purchasing.
              </p>
              <div className="mt-5 inline-flex items-center rounded-full border border-[#d8e5f5] bg-[#eaf3ff] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0071e3]">
                Built for clean sourcing
              </div>
            </div>

            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {footerColumns.map((col) => (
                <div key={col.title}>
                  <h4 className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
                    {col.title}
                  </h4>
                  <ul className="space-y-3 text-sm leading-6 text-[#6e6e73]">
                    {col.links.map((link) => (
                      <li
                        key={link}
                        className="transition duration-200 hover:text-[#1d1d1f]"
                      >
                        {link}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-6 text-sm text-[#6e6e73] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Eleczo Clone</p>
            <p>Designed for a simple, polished ecommerce browsing experience.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
