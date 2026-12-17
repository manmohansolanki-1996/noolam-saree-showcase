"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { cx } from "@/lib/format";
import { CATEGORY_CONFIG, CATEGORY_KEYS } from "@/lib/categoryConfig";
import { getArchiveCards } from "@/lib/catalog";
import { useCartStore } from "@/state/cartStore";
import { useWishlistStore } from "@/state/wishlistStore";
import { useUiStore } from "@/state/uiStore";
import { useHasMounted } from "@/lib/useHasMounted";

const TOP_LINKS = [
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Our Story", href: "/our-story" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const mounted = useHasMounted();
  const cartCount = useCartStore((s) => s.count());
  const openCart = useCartStore((s) => s.open);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const openSearch = useUiStore((s) => s.openSearch);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || !isHome;
  const activeCategory = CATEGORY_KEYS.find((k) => pathname?.startsWith(`/${k}`));

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          solid ? "py-2" : "py-4"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div
            className={cx(
              "flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6",
              solid ? "bg-ivory/95 shadow-md backdrop-blur-md" : "bg-walnut/55 backdrop-blur-md"
            )}
          >
            <Link href="/" className="flex items-center gap-2" onClick={() => setOpenMenu(null)}>
              <span className={cx("font-display text-xl tracking-wide", solid ? "text-charcoal" : "text-ivory")}>
                NOOLAM
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setOpenMenu(null)}>
              {CATEGORY_KEYS.map((key) => {
                const config = CATEGORY_CONFIG[key];
                const active = activeCategory === key;
                return (
                  <div key={key} className="relative" onMouseEnter={() => setOpenMenu(key)}>
                    <Link
                      href={`/${key}`}
                      className={cx(
                        "rounded-full px-4 py-2 text-sm font-medium transition",
                        active
                          ? solid
                            ? "bg-charcoal text-ivory"
                            : "bg-ivory text-charcoal"
                          : solid
                            ? "text-charcoal hover:bg-champagne/40"
                            : "text-ivory/90 hover:bg-ivory/10"
                      )}
                    >
                      {config.label}
                    </Link>
                  </div>
                );
              })}
              {TOP_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cx(
                    "rounded-full px-4 py-2 text-sm font-medium transition",
                    solid ? "text-charcoal hover:bg-champagne/40" : "text-ivory/90 hover:bg-ivory/10"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1 sm:gap-2">
              <button
                aria-label="Search"
                onClick={openSearch}
                className={cx(
                  "flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-champagne/30",
                  solid ? "text-charcoal" : "text-ivory"
                )}
              >
                <Search className="h-[18px] w-[18px]" />
              </button>
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className={cx(
                  "relative flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-champagne/30",
                  solid ? "text-charcoal" : "text-ivory"
                )}
              >
                <Heart className="h-[18px] w-[18px]" />
                {mounted && wishlistCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-maroon text-[10px] font-semibold text-ivory">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                aria-label="Shopping bag"
                onClick={openCart}
                className={cx(
                  "relative flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-champagne/30",
                  solid ? "text-charcoal" : "text-ivory"
                )}
              >
                <ShoppingBag className="h-[18px] w-[18px]" />
                {mounted && cartCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-maroon text-[10px] font-semibold text-ivory">
                    {cartCount}
                  </span>
                )}
              </button>
              <Link
                href="/our-story#visit"
                className={cx(
                  "ml-1 hidden items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition sm:flex",
                  solid ? "border-maroon text-maroon hover:bg-maroon hover:text-ivory" : "border-ivory text-ivory hover:bg-ivory hover:text-charcoal"
                )}
              >
                Visit the Store
              </Link>
              <button
                aria-label="Open menu"
                onClick={() => setMobileOpen(true)}
                className={cx(
                  "flex h-9 w-9 items-center justify-center rounded-full lg:hidden",
                  solid ? "text-charcoal" : "text-ivory"
                )}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mega menu */}
          <div
            className={cx(
              "mx-auto mt-2 hidden max-w-7xl overflow-hidden rounded-2xl bg-ivory shadow-xl transition-all duration-200 lg:block",
              openMenu ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"
            )}
            onMouseEnter={() => setOpenMenu(openMenu)}
            onMouseLeave={() => setOpenMenu(null)}
          >
            {openMenu && <MegaMenuContent categoryKey={openMenu} onNavigate={() => setOpenMenu(null)} />}
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function MegaMenuContent({ categoryKey, onNavigate }: { categoryKey: string; onNavigate: () => void }) {
  if (!CATEGORY_KEYS.includes(categoryKey as any)) return null;
  const key = categoryKey as (typeof CATEGORY_KEYS)[number];
  const config = CATEGORY_CONFIG[key];
  const archive = getArchiveCards(key).slice(0, 1)[0];

  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      <div className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-2">
        {config.navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            onClick={onNavigate}
            className="rounded-lg px-2 py-1.5 text-sm text-charcoal transition hover:bg-champagne/30"
          >
            {link.label}
          </Link>
        ))}
        <Link
          href={`/${key}`}
          onClick={onNavigate}
          className="col-span-2 mt-2 text-sm font-semibold text-maroon hover:underline underline-offset-4"
        >
          Explore all {config.label} →
        </Link>
      </div>
      <Link href={`/${key}`} onClick={onNavigate} className="group relative block overflow-hidden rounded-xl">
        {archive && (
          <Image
            src={archive.image}
            alt={config.tagline}
            width={360}
            height={220}
            className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent" />
        <p className="absolute bottom-2 left-3 font-display text-sm text-ivory">{config.tagline}</p>
      </Link>
    </div>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div
      className={cx(
        "fixed inset-0 z-[60] transition-opacity duration-300 lg:hidden",
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      )}
    >
      <div className="absolute inset-0 bg-charcoal/50" onClick={onClose} />
      <div
        className={cx(
          "absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col overflow-y-auto bg-ivory p-6 shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-xl text-charcoal">NOOLAM</span>
          <button aria-label="Close menu" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-champagne/30">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-1">
          {CATEGORY_KEYS.map((key) => (
            <Link
              key={key}
              href={`/${key}`}
              onClick={onClose}
              className="rounded-xl px-3 py-3 text-lg font-display text-charcoal hover:bg-champagne/30"
            >
              {CATEGORY_CONFIG[key].label}
            </Link>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-1 border-t border-muted/20 pt-4">
          {TOP_LINKS.map((link) => (
            <Link key={link.href} href={link.href} onClick={onClose} className="rounded-xl px-3 py-2.5 text-sm text-charcoal hover:bg-champagne/30">
              {link.label}
            </Link>
          ))}
          <Link href="/wishlist" onClick={onClose} className="rounded-xl px-3 py-2.5 text-sm text-charcoal hover:bg-champagne/30">
            Wishlist
          </Link>
        </div>

        <Link
          href="/our-story#visit"
          onClick={onClose}
          className="mt-6 rounded-full bg-maroon px-5 py-3 text-center text-sm font-semibold text-ivory"
        >
          Visit the Store
        </Link>
      </div>
    </div>
  );
}
