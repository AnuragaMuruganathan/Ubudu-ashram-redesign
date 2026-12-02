"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Close, Menu } from "@/components/icons";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Programs", href: "#programs", id: "programs" },
  { label: "Ashram stay", href: "#stay", id: "stay" },
  { label: "Videos", href: "#videos", id: "videos" },
  { label: "Books", href: "#books", id: "books" },
  { label: "Articles", href: "#articles", id: "articles" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = [...navItems.map((item) => document.getElementById(item.id)), document.getElementById("contact")].filter(
      (section): section is HTMLElement => Boolean(section),
    );
    let frame = 0;
    const updateActive = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.3, 260);
      let current = "";
      sections.forEach((section) => {
        if (section.offsetTop <= marker) current = section.id;
      });
      setActive((previous) => (previous === current ? previous : current));
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateActive();
      });
    };
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      updateActive();
    });
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        window.requestAnimationFrame(() => toggleRef.current?.focus());
      }
    };
    const desktop = window.matchMedia("(min-width: 1081px)");
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const followMobileLink = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const id = href.slice(1);
    setActive(id);
    setOpen(false);
    window.requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (!target) return;
      window.history.pushState(null, "", href);
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
      target.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
    });
  };

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a className="brand" href="#top" aria-label="Anand Ashram Ubud, back to top" onClick={closeMenu}>
          <Image src="/images/ashram-emblem.png" alt="" width={50} height={50} priority />
          <span className="brand-name">Anand Ashram</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              className={active === item.id ? "nav-link is-active" : "nav-link"}
              href={item.href}
              aria-current={active === item.id ? "location" : undefined}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          className={active === "contact" ? "header-cta is-active" : "header-cta"}
          href="#contact"
          aria-current={active === "contact" ? "location" : undefined}
        >
          Plan a visit <ArrowUpRight />
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <div className="mobile-nav-inner">
            {navItems.map((item) => (
              <a
                key={item.id}
                className={active === item.id ? "mobile-nav-link is-active" : "mobile-nav-link"}
                href={item.href}
                aria-current={active === item.id ? "location" : undefined}
                onClick={(event) => followMobileLink(event, item.href)}
              >
                {item.label}
              </a>
            ))}
            <a className="button button-gold" href="#contact" onClick={(event) => followMobileLink(event, "#contact")}>
              Plan a visit <ArrowUpRight />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
