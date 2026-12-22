import { FreightScene } from "@/components/freight-scene";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./logistics.css";
import Link from "next/link";
import { LOGISTICS_URL, PRODUCT_NAV_ITEMS } from "@/lib/navigation";
import { TripDemo } from "@/components/trip-demo";

export const metadata = {
  title: { absolute: "Logistics Management Software for Transport Teams | ZERAM" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="freight">
        <div className="site-frame freight-grid">
          <div className="freight-copy">
            <p className="freight-label"><span/> ZERAM Logistics</p>
            <h1>Every trip,<br/>from booking<br/>to <em>payment.</em></h1>
            <p className="intro">A logistics management system for transport teams. Assign drivers, track deliveries and see who still owes you money.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a className="launch" href={LOGISTICS_URL}>Open Logistics <ArrowUpRight size={18}/></a>
              <Link className="tour-link" href="/contact?interest=logistics-demo">Book a Logistics demo</Link>
              <a className="tour-link" href="#workflow"><ArrowDown size={19}/> How it works</a>
            </div>
          </div>
          <FreightScene/>
        </div>
      </section>
      <div className="operations">
        <TripDemo/>
      </div>
      <section id="products" className="site-green scroll-mt-16 py-7">
        <div className="site-frame">
          <h2 className="text-2xl font-semibold">Other ZERAM products</h2>
          <p className="mt-2 text-[#cde8df]">Work on these products is paused while we focus on ZERAM Logistics.</p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_NAV_ITEMS.slice(1).map(({href,label,description}) => <Link key={href} href={href} className="border-t border-mint/30 pt-4 hover:text-mint"><span className="flex items-center justify-between font-semibold">{label}<ArrowUpRight className="text-mint" size={16}/></span><span className="mt-2 block text-sm text-[#cde8df]">{description}</span></Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
