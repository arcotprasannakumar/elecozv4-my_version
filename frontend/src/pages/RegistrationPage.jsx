import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function RegistrationPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7]">
      <Navbar />

      <main className="page-main py-8 md:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <section className="surface-card mx-auto w-full max-w-md p-6 sm:p-10 lg:order-2">
            <div className="mb-8 text-center sm:text-left">
              <p className="eyebrow">
                New Account
              </p>
              <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[#1d1d1f]">
                Create Account
              </h1>
              <p className="mt-3 text-sm leading-6 text-[#6e6e73]">
                Create your account to keep product discovery, saved items, and future shopping steps in one place.
              </p>
            </div>

            <form className="space-y-5">
              <div>
                <label className="label-text">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="input-field"
                />
                <p className="mt-2 text-xs leading-5 text-[#6e6e73]">
                  This is only for interface preview right now and does not create a real account yet.
                </p>
              </div>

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
                  Backend signup can connect here later without changing the page flow.
                </p>
              </div>

              <div>
                <label className="label-text">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Create a password"
                  className="input-field"
                />
              </div>

              <div>
                <label className="label-text">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="Confirm your password"
                  className="input-field"
                />
              </div>

              <button
                type="button"
                className="primary-button w-full"
                disabled
              >
                Create Account
              </button>
            </form>

            <p className="mt-4 text-center text-xs leading-5 text-[#6e6e73] sm:text-left">
              Account creation is currently a preview-only flow, so this action will be enabled once real authentication is added.
            </p>

            <div className="pastel-lavender-surface mt-6 rounded-2xl px-4 py-4 text-center text-sm text-[#6e6e73]">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                Already registered?
              </p>
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-link"
              >
                Login
              </Link>
            </div>
          </section>

          <section className="hero-panel elevated-panel hidden p-8 lg:block xl:p-10">
            <p className="eyebrow">
              Join Eleczo
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-[#1d1d1f]">
              Create your account and keep your buying journey organized.
            </h1>
            <p className="muted-copy mt-5 max-w-lg text-base">
              Build a simple account entry experience that feels trustworthy today and is ready for backend integration later.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="pastel-blue-surface rounded-2xl p-5">
                <h2 className="text-lg font-semibold text-[#1d1d1f]">
                  Smooth onboarding
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                  Clear fields, comfortable spacing, and a layout aligned with the storefront.
                </p>
              </div>

              <div className="pastel-green-surface rounded-2xl p-5">
                <h2 className="text-lg font-semibold text-[#1d1d1f]">
                  Ready for future auth
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                  The page stays UI-only today while giving you a stronger path for real authentication later.
                </p>
              </div>
            </div>

            <div className="pastel-lavender-surface mt-8 rounded-2xl px-5 py-4">
              <p className="text-sm font-semibold text-[#1d1d1f]">
                Support note
              </p>
              <p className="mt-2 text-sm leading-6 text-[#6e6e73]">
                These forms are safe static screens and do not send data anywhere yet.
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default RegistrationPage;
