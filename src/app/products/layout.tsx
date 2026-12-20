import Link from "next/link";

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <aside className="border-b border-line bg-[#12382e] px-5 py-4 text-center text-sm text-white">
        This product is paused. Explore our current focus,{" "}
        <Link className="font-semibold text-mint underline underline-offset-4" href="/">
          ZERAM Logistics
        </Link>.
      </aside>
      {children}
    </>
  );
}
