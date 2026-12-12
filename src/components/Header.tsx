"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { productGroups, products } from "@/content/products";
import { Mark } from "@/components/Mark";

const links = [
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Insights" },
  { href: "/partners/", label: "Partners" },
  { href: "/careers/", label: "Careers" },
  { href: "/contact/", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<"products" | "mobile" | null>(null);
  const [mobileProducts, setMobileProducts] = useState(false);
  const enquireHref = pathname === "/" ? "/#enquire" : "/contact/#enquire";

  useEffect(() => {
    setOpen(null);
    setMobileProducts(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(null);
    }
    function onPointer(event: MouseEvent) {
      const header = document.getElementById("site-header");
      if (header && event.target instanceof Node && !header.contains(event.target)) {
        setOpen(null);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    document.body.style.overflow = open === "mobile" ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
      document.body.style.overflow = "";
    };
  }, [open]);

  function current(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href);
  }

  return (
    <header className="site-header" id="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="wordmark" aria-label="Calabrate Financing, home">
          <Mark />
          <span>
            <span className="wordmark-name">Calabrate</span>
            <span className="wordmark-sub">Financing</span>
          </span>
        </Link>
        <nav className="nav desktop-nav" aria-label="Primary">
          <button
            type="button"
            className="nav-button"
            aria-expanded={open === "products"}
            aria-controls="finance-menu"
            aria-current={pathname.startsWith("/products") ? "page" : undefined}
            onClick={() => setOpen(open === "products" ? null : "products")}
          >
            Finance
          </button>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              aria-current={current(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link className="btn nav-cta" href={enquireHref}>
            Enquire
          </Link>
        </nav>
        <div className="header-tools">
          <Link className="btn" href={enquireHref}>
            Enquire
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open === "mobile"}
            aria-controls="mobile-menu"
            onClick={() => setOpen(open === "mobile" ? null : "mobile")}
          >
            {open === "mobile" ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div id="finance-menu" className="mega" hidden={open !== "products"}>
        <div className="wrap mega-inner">
          {productGroups.map((group) => (
            <div key={group}>
              <p className="mega-label">{group}</p>
              {products
                .filter((product) => product.group === group)
                .map((product) => (
                  <Link key={product.slug} href={`/products/${product.slug}/`} onClick={() => setOpen(null)}>
                    {product.title}
                  </Link>
                ))}
            </div>
          ))}
          <div className="mega-aside">
            <p className="mega-label">Not sure</p>
            <p>Tell us what the money has to do. We will say which shape of finance is worth a conversation.</p>
            <Link href="/products/" onClick={() => setOpen(null)}>
              All finance types
            </Link>
          </div>
        </div>
      </div>
      <div id="mobile-menu" className="mobile-panel" hidden={open !== "mobile"}>
        <div className="wrap">
          <button type="button" className="nav-button" aria-expanded={mobileProducts} onClick={() => setMobileProducts((value) => !value)}>
            Finance
          </button>
          {mobileProducts ? (
            <div className="mobile-sub">
              <Link href="/products/" onClick={() => setOpen(null)}>
                All finance types
              </Link>
              {products.map((product) => (
                <Link key={product.slug} href={`/products/${product.slug}/`} onClick={() => setOpen(null)}>
                  {product.title}
                </Link>
              ))}
            </div>
          ) : null}
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(null)}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
