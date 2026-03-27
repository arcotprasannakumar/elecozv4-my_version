import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <Navbar />

      <main className="page-main py-8 md:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[0.98fr_0.92fr]">
          <section className="hero-panel elevated-panel hidden p-8 lg:block xl:p-10">
            <p className="eyebrow">
              Welcome Back
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#1d1d1f]">
              Sign in and continue your product journey with confidence.
            </h1>
            <p className="muted-copy mt-5 max-w-lg text-base">
              Access saved products, revisit the catalog quickly, and keep your storefront experience organized from one clean entry point.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="pastel-blue-surface rounded-2xl p-5">
                <h2 className="text-lg font-semibold text-[#1d1d1f]">
                  Faster access
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                  Return to products, categories, and saved shopping actions with less friction.
                </p>
              </div>

              <div className="pastel-green-surface rounded-2xl p-5">
                <h2 className="text-lg font-semibold text-[#1d1d1f]">
                  Private and simple
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                  This UI stays lightweight and frontend-only while matching the rest of the storefront.
                </p>
              </div>
            </div>

            <div className="pastel-lavender-surface mt-8 rounded-2xl px-5 py-4">
              <p className="text-sm font-semibold text-[#1d1d1f]">
                Trust note
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                Account screens are currently demo-only and safe to explore without backend dependencies.
              </p>
            </div>
          </section>

          <section className="surface-card mx-auto w-full max-w-md p-6 sm:p-10">
            <div className="mb-8 text-center sm:text-left">
              <p className="eyebrow">
                Account Access
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#1d1d1f]">
                Login
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#6e6e73]">
                Sign in to continue browsing products, managing saved items, and keeping your shopping flow connected.
              </p>
            </div>

            <form className="space-y-5">
              <div>
                <label className="label-text">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="input-field"
                />
                <p className="mt-2 text-xs leading-5 text-[#6e6e73]">
                  Use any email format here. This screen is UI-only for now.
                </p>
              </div>

              <div>
                <label className="label-text">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="input-field"
                />
                <p className="mt-2 text-xs leading-5 text-[#6e6e73]">
                  Password handling can be connected later when backend auth is added.
                </p>
              </div>

              <button
                type="button"
                className="primary-button w-full"
                disabled
              >
                Sign In
              </button>
            </form>

            <p className="mt-4 text-center text-xs leading-5 text-[#6e6e73] sm:text-left">
              Sign-in remains UI-only in this demo, so the button is intentionally disabled until backend auth is connected.
            </p>

            <div className="mt-6 rounded-2xl border border-[#e5e5e7] bg-[#f8f8fa] px-4 py-4 text-center text-sm text-[#6e6e73]">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                Need an account?
              </p>
              Don&apos;t have an account?{" "}
              <Link
                to="/register"
                className="text-link"
              >
                Register
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default LoginPage;
