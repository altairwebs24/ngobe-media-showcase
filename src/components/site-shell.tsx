import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ngobeMedia } from "@/lib/ngobe-media";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="site-header">
      <div className="site-container site-header-inner">
        <Link
          to="/"
          className="site-brand"
          aria-label="Ngobe Media home"
          onClick={() => setMenuOpen(false)}
        >
          <img src={ngobeMedia.logo} alt="Ngobe Media" />
        </Link>

        <nav className="site-nav-desktop" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                className="site-nav-link"
                data-active={active}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="site-header-action">
          <Button asChild size="sm">
            <Link to="/contact">
              Let’s talk <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="site-menu-button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>

      {menuOpen ? (
        <nav id="mobile-navigation" className="site-mobile-nav" aria-label="Mobile navigation">
          {navigation.map((item) => {
            const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
            return (
              <Link
                key={item.to}
                to={item.to}
                className="site-mobile-link"
                data-active={active}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            );
          })}
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer-main">
          <div className="site-footer-brand">
            <Link to="/" aria-label="Ngobe Media home">
              <img src={ngobeMedia.logo} alt="Ngobe Media" />
            </Link>
            <p>Technical and backstage support for events in Mbombela and beyond.</p>
          </div>
          <div className="site-footer-nav">
            <span className="footer-label">Explore</span>
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <Link to="/work">Selected work</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="site-footer-nav">
            <span className="footer-label">Get in touch</span>
            <a href="tel:+27793727041">079 372 7041</a>
            <a href="mailto:ngobemedia@gmail.com">ngobemedia@gmail.com</a>
            <a href="https://wa.me/27793727041" target="_blank" rel="noreferrer">
              WhatsApp Ngobe Media
            </a>
          </div>
        </div>
        <div className="site-footer-bottom">
          <span>Ngobe Media</span>
          <span>50 Brown Street · Mbombela, South Africa</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      {children}
      <SiteFooter />
    </>
  );
}

export function PageIntro({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
}) {
  return (
    <section className="site-container page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">
        {title} <em>{accent}</em>
      </h1>
      <p className="page-intro-description">{description}</p>
    </section>
  );
}