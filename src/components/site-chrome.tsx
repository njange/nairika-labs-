import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { services } from "../lib/services";

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

/** Link to a home-page section. The router ignores a repeat click on the current hash, so scroll here. */
function SectionLink({
  section,
  className,
  onNavigate,
  children,
}: {
  section: string;
  className?: string;
  onNavigate?: (() => void) | undefined;
  children: ReactNode;
}) {
  return (
    <Link
      to="/"
      hash={section}
      className={className}
      onClick={() => {
        onNavigate?.();
        if (window.location.hash === `#${section}`) {
          document.getElementById(section)?.scrollIntoView();
        }
      }}
    >
      {children}
    </Link>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <>
      <SectionLink section="about" onNavigate={onNavigate}>
        Studio
      </SectionLink>
      <SectionLink section="services" onNavigate={onNavigate}>
        Services
      </SectionLink>
      <Link to="/work" className="nav-page" onClick={onNavigate}>
        Work
      </Link>
      <SectionLink section="process" onNavigate={onNavigate}>
        Process
      </SectionLink>
      <SectionLink section="contact" onNavigate={onNavigate}>
        Contact
      </SectionLink>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Nairika Labs home" onClick={close}>
        <BrandMark />
        <span>Nairika Labs</span>
      </Link>
      <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
        <NavLinks />
      </nav>
      <SectionLink className="header-cta hidden md:inline-flex" section="contact">
        Start a project <ArrowUpRight size={17} />
      </SectionLink>
      <button
        ref={toggleRef}
        type="button"
        className="menu-button md:hidden"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav
        id="mobile-menu"
        className="mobile-menu md:hidden"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        <NavLinks onNavigate={close} />
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-intro">
          <Link className="brand footer-brand" to="/">
            <BrandMark />
            <span>Nairika Labs Services</span>
          </Link>
          <p>Technology shaped around your ambition, supported beyond launch.</p>
        </div>
        <div className="footer-column">
          <strong>Explore</strong>
          <SectionLink section="about">Studio</SectionLink>
          <SectionLink section="services">Services</SectionLink>
          <Link to="/work">Our work</Link>
          <SectionLink section="process">How we work</SectionLink>
          <SectionLink section="contact">Contact</SectionLink>
        </div>
        <div className="footer-column">
          <strong>Services</strong>
          {services.map((service) => (
            <Link key={service.slug} to="/services/$serviceId" params={{ serviceId: service.slug }}>
              {service.title}
            </Link>
          ))}
        </div>
        <div className="footer-column">
          <strong>Talk to us</strong>
          <a href="mailto:consult@nairika.co.ke">consult@nairika.co.ke</a>
          <span>Nairobi, Kenya</span>
          <span>Available worldwide</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Nairika Labs Services</span>
        <span>Build with clarity. Grow with confidence.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
