import Image from "next/image";
import { ArrowRight, CircleCheck, ShieldCheck } from "lucide-react";
import { HERO_HIGHLIGHTS } from "@/data/securityData";

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden border-b border-slate-200 bg-white text-slate-900">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        {/* Left Column */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-700">
            <ShieldCheck className="h-3.5 w-3.5 text-[#CC0000]" />
            Zero-Trust Network &amp; Endpoint Protection
          </div>

          <h1 className="text-4xl font-light leading-[1.15] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Canon IP Security{" "}
            <span className="font-semibold text-[#CC0000]">
              Advanced Network Defense
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Protect your enterprise infrastructure directly from firmware
            root-of-trust up to the network perimeter. Defend your Canon
            imaging assets and endpoints against ransomware, IP spoofing, and
            zero-day exploits using hardware-isolated security.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#plans"
              className="group flex items-center gap-2 bg-[#CC0000] px-8 py-3.5 font-medium text-white transition-colors hover:bg-[#A30000]"
            >
              Get Protected Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="border border-slate-300 bg-white px-8 py-3.5 font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              View Tech Specifications
            </a>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6">
            {HERO_HIGHLIGHTS.map((highlight) => (
              <div key={highlight} className="flex items-center gap-2.5">
                <CircleCheck className="h-4 w-4 shrink-0 text-[#CC0000]" />
                <span className="text-sm font-medium text-slate-600">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="flex justify-center lg:justify-end">
          <Image
            src="/lock.jpg"
            alt="Canon IP Security Protection Dashboard"
            width={520}
            height={520}
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
}
