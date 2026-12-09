"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, ExternalLink, Menu, X } from "lucide-react";
import type { NavItem, ProductNavItem } from "@/lib/navigation";

interface MobileNavProps {
  items: readonly NavItem[];
  products: readonly ProductNavItem[];
  auditPulseAppUrl: string | null;
  invoicePulseAppUrl: string | null;
}

export function MobileNav({
  items,
  products,
  auditPulseAppUrl,
  invoicePulseAppUrl,
}: MobileNavProps) {
  const pathname = usePathname();
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const [productsOpen, setProductsOpen] = useState(false);
  const open = openedPath === pathname;
  const menuId = useId();
  const productsListId = useId();
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const productsButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    productsButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenedPath(null);
        setProductsOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleToggle() {
    if (open) {
      setOpenedPath(null);
      setProductsOpen(false);
      return;
    }
    setOpenedPath(pathname);
  }

  function handleClose() {
    setOpenedPath(null);
    setProductsOpen(false);
    toggleButtonRef.current?.focus();
  }

  function closeMenu() {
    setOpenedPath(null);
    setProductsOpen(false);
  }

  function isActive(href: string): boolean {
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  }

  const productsActive = products.some((product) =>
    isActive(product.href)
  );

  return (
    <div className="md:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-elevated"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Menu className="h-5 w-5" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <>
          <div
            aria-hidden="true"
            onClick={handleClose}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/65"
          />
          <nav
            id={menuId}
            aria-label="Mobile navigation"
            className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-[#0c1613] px-6 py-6 shadow-2xl"
          >
            <ul className="flex flex-col gap-1">
              <li>
                <button
                  ref={productsButtonRef}
                  type="button"
                  aria-expanded={productsOpen}
                  aria-controls={productsListId}
                  onClick={() => setProductsOpen((value) => !value)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    productsActive || productsOpen
                      ? "bg-elevated text-mint"
                      : "text-ink-secondary hover:bg-surface hover:text-ink"
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      productsOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {productsOpen ? (
                  <ul
                    id={productsListId}
                    className="mt-1 flex flex-col gap-1 border-l border-line pl-3"
                  >
                    {products.map((product) => {
                      const active = isActive(product.href);
                      return (
                        <li key={product.href}>
                          <Link
                            href={product.href}
                            aria-current={active ? "page" : undefined}
                            onClick={closeMenu}
                            className={`flex min-h-[44px] flex-col justify-center rounded-lg px-3 py-2 text-sm transition-colors ${
                              active
                                ? "bg-elevated text-mint"
                                : "text-ink-secondary hover:bg-surface hover:text-ink"
                            }`}
                          >
                            <span className="font-semibold">{product.label}</span>
                            <span className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                              {product.description}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
              </li>

              {items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={closeMenu}
                      className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                        active
                          ? "bg-elevated text-mint"
                          : "text-ink-secondary hover:bg-surface hover:text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-col gap-3 border-t border-line pt-5">
              <Link
                href="/contact?interest=demo"
                onClick={closeMenu}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-mint px-4 py-2.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-hover"
              >
                <span>Book a demo</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {auditPulseAppUrl ? (
                <a
                  href={auditPulseAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-elevated"
                >
                  <span>Open AuditPulse AI</span>
                  <ExternalLink className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                </a>
              ) : null}

              {invoicePulseAppUrl ? (
                <a
                  href={invoicePulseAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-elevated"
                >
                  <span>Open InvoicePulse AI</span>
                  <ExternalLink className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </nav>
        </>
      ) : null}
    </div>
  );
}
