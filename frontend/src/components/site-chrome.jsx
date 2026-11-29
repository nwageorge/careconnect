import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronRight, Search, Menu, X, ArrowRight } from "lucide-react";
import { useAuth } from "@/App";
import { VoallenLogo } from "@/components/voallen-logo";
import { ThemeToggle } from "@/components/theme-toggle";

// The site header and the things every page shares. The wordmark sits on the
// left, plain links in the middle, and an outlined "Log in" pill plus a solid
// "Create account" pill on the right. It stays fixed at the top of every page.
// With `overlay` (the home page) it starts transparent with white text over
// the full-bleed hero photo and turns into the solid frosted bar once the page
// scrolls, so it is always readable.

export const SITE_NAV = [
  { href: "/visits", label: "Visits" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/agencies", label: "Find Care" },
  { href: "/stories", label: "Stories" },
  { href: "/caregivers", label: "Caregivers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// Height of the fixed header, for pages that need to clear it.
export const HEADER_OFFSET = "pt-[64px] sm:pt-[76px]";

const navClass = (onPhoto) => ({ isActive }) =>
  `relative text-[15px] whitespace-nowrap font-medium tracking-[-0.01em] transition-colors after:absolute after:left-0 after:-bottom-1.5 after:h-[2px] after:transition-all ${
    onPhoto ? "after:bg-white" : "after:bg-[var(--olive)]"
  } ${
    onPhoto
      ? isActive ? "text-white after:w-full" : "text-white/85 hover:text-white after:w-0 hover:after:w-full"
      : isActive ? "text-stone-900 after:w-full" : "text-stone-600 hover:text-stone-900 after:w-0 hover:after:w-full"
  }`;

export const SiteHeader = ({ overlay = false }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > (overlay ? 40 : 8));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  // Close the mobile menu when the page changes
  useEffect(() => setOpen(false), [pathname]);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  // Transparent over the hero photo until the page scrolls (or the menu opens)
  const onPhoto = overlay && !scrolled && !open;
  const iconBtn = onPhoto ? "text-white hover:bg-white/15" : "text-stone-800 hover:bg-stone-100";

  const outlinePill = `inline-flex items-center gap-1 rounded-full border px-4 py-2 text-[14px] leading-4 font-medium transition-colors ${
    onPhoto
      ? "border-white/80 text-white hover:bg-white/15"
      : "border-stone-300 text-stone-900 hover:border-stone-900"
  }`;
  // Green "Create account" pill with a round arrow badge, as on the hero
  const solidPill = "group btn-green inline-flex items-center gap-2 rounded-full pl-4 pr-1 py-1 text-[14px] leading-4";
  const pillArrow = (
    <span className="pill-arrow !w-7 !h-7">
      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
    </span>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-[64px] sm:h-[76px] ${
        onPhoto ? "op-header-clear" : "op-header"
      } ${scrolled ? "is-scrolled" : ""}`}
      data-testid="site-header"
      data-overlay={onPhoto ? "true" : "false"}
    >
      <div className="h-full max-w-[1360px] mx-auto px-5 sm:px-8 flex justify-between items-center gap-5">
        <Link to="/" aria-label="Voallen home" className="shrink-0 flex items-center">
          {/* The logo is always white with the green "ll". On the cream bar it sits
              on a small forest-green tile so the white letters stay readable. */}
          <span
            className={`inline-flex items-center rounded-xl transition-colors duration-200 ${
              onPhoto ? "px-0 py-0" : "bg-[#1c2617] px-3 py-2 dark:bg-transparent dark:px-0 dark:py-0"
            }`}
          >
            <VoallenLogo size="md" tone="light" />
          </span>
        </Link>

        {/* Desktop nav: plain text links */}
        <nav className="hidden xl:flex items-center gap-7" aria-label="Main">
          {SITE_NAV.map((link) => (
            <NavLink key={link.href} to={link.href} className={navClass(onPhoto)}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden sm:flex items-center gap-2 xl:gap-3 shrink-0">
          <Link to="/agencies" aria-label="Search caregivers" className={`p-2 rounded-full transition-colors ${iconBtn}`}>
            <Search className="w-[18px] h-[18px]" />
          </Link>
          <ThemeToggle className={iconBtn} />
          {user ? (
            <>
              <Link to="/dashboard" className={outlinePill} data-testid="nav-dashboard">
                Dashboard <ChevronRight className="w-4 h-4" />
              </Link>
              <button onClick={handleLogout} className={solidPill} data-testid="logout-btn">
                Logout {pillArrow}
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={outlinePill} data-testid="nav-login">
                Log in
              </Link>
              <Link to="/signup" className={solidPill} data-testid="nav-signup">
                Create account {pillArrow}
              </Link>
            </>
          )}
          {/* Menu button for tablets, where the text links don't fit */}
          <button
            className={`xl:hidden p-2 rounded-full ${iconBtn}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="sm:hidden flex items-center gap-1">
          <ThemeToggle className={iconBtn} />
          <button
            className={`p-2 rounded-full ${iconBtn}`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile and tablet menu */}
      {open && (
        <div className="xl:hidden op-card mx-3 sm:mx-6 mt-2 sm:ml-auto sm:w-80 p-4 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col space-y-1 mb-4" aria-label="Mobile">
            {SITE_NAV.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `px-4 py-3 font-medium text-base rounded-xl transition-colors ${isActive ? "bg-stone-100 text-stone-900 font-semibold" : "text-stone-900 hover:bg-stone-100"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="border-t border-stone-200 pt-4 space-y-2 sm:hidden">
            {user ? (
              <>
                <Link to="/dashboard" className="btn-outline block px-4 py-3 rounded-full text-base text-center">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="w-full px-4 py-3 text-red-600 font-medium text-base text-center hover:bg-white/60 rounded-full transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline block px-4 py-3 rounded-full text-base text-center">
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="btn-primary block w-full rounded-full px-4 py-3 text-base text-center"
                >
                  Create account
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

// Scroll to the top on every page change (or to #anchor when the link has one),
// like a normal multi-page site.
export const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};

// Sets the browser tab title for a page.
export const usePageTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Voallen` : "Voallen | Companionship visits with proof of care";
  }, [title]);
};

// Shared page intro used by the inner pages: blue eyebrow, an oversized
// editorial headline, and the lead text set beside it on wide screens.
export const PageIntro = ({ eyebrow, title, lead, center = false, children }) => (
  <div className={`pt-12 sm:pt-20 pb-10 sm:pb-16 ${center ? "text-center mx-auto max-w-4xl" : "max-w-5xl"}`}>
    {eyebrow && (
      <p className="eyebrow mb-4">{eyebrow}</p>
    )}
    <h1 className="font-display text-[3rem] sm:text-7xl lg:text-[6.5rem] text-stone-900 leading-[0.95] mb-8">
      {title}
    </h1>
    {lead && <p className={`text-lg sm:text-[22px] text-stone-500 leading-[1.45] max-w-2xl ${center ? "mx-auto" : ""}`}>{lead}</p>}
    {children}
  </div>
);
