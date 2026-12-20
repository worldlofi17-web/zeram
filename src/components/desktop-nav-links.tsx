"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { NavItem, ProductNavItem } from "@/lib/navigation";

interface DesktopNavLinksProps {
  items: readonly NavItem[];
  products: readonly ProductNavItem[];
}

export function DesktopNavLinks({ items, products }: DesktopNavLinksProps) {
  const pathname = usePathname();
  const [productsOpen, setProductsOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const productsActive = products.some(
    (product) =>
      pathname === product.href || pathname.startsWith(`${product.href}/`)
  );

  useEffect(() => {
    if (!productsOpen) return;

    function handlePointerDown(event: MouseEvent | TouchEvent) {
      const target = event.target;
      if (
        target instanceof Node &&
        containerRef.current &&
        !containerRef.current.contains(target)
      ) {
        setProductsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setProductsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [productsOpen]);

  return (
    <ul className="flex items-center gap-4 lg:gap-6">
      <li ref={containerRef} className="relative">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={productsOpen}
          aria-controls={menuId}
          aria-haspopup="true"
          onClick={() => setProductsOpen((open) => !open)}
          className={`inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium transition-colors ${
            productsActive || productsOpen
              ? "text-ink"
              : "text-ink-secondary hover:text-ink"
          }`}
        >
          <span>Products</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${
              productsOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        {productsOpen ? (
          <ul
            id={menuId}
            className="absolute left-0 top-full mt-3 w-72 rounded-xl border border-line-strong bg-[#081510] p-2 shadow-2xl"
          >
            {products.map((product) => {
              const isActive =
                pathname === product.href ||
                pathname.startsWith(`${product.href}/`);
              return (
                <li key={product.href}>
                  <Link
                    href={product.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setProductsOpen(false)}
                    className={`flex flex-col gap-1 rounded-lg px-3 py-2.5 transition-colors ${
                      isActive
                        ? "bg-elevated text-mint"
                        : "text-ink-secondary hover:bg-surface hover:text-ink"
                    }`}
                  >
                    <span className="text-sm font-semibold">{product.label}</span>
                    <span className="text-xs leading-relaxed text-ink-muted">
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
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`whitespace-nowrap text-sm font-medium transition-colors ${
                isActive ? "text-ink" : "text-ink-secondary hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
