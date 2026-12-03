import { Check, ShieldAlert, ShieldCheck } from "lucide-react";
import { PRICING_PLANS } from "@/data/securityData";

export default function Pricing() {
  return (
    <section id="plans" className="bg-white py-24 text-slate-900">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-[#CC0000]">
            Licensing Models
          </h2>
          <p className="mt-2 text-3xl font-light text-slate-900 sm:text-4xl">
            Commercial Procurement{" "}
            <span className="font-semibold">Configurations</span>
          </p>
          <p className="mt-4 text-sm text-slate-500">
            Select an official enterprise license tier to secure your Canon IP
            &amp; endpoint infrastructure long-term.
          </p>
        </div>

        <div className="grid items-stretch gap-8 md:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between border bg-white p-8 transition-shadow duration-300 hover:shadow-md ${
                plan.recommended
                  ? "border-[#CC0000] shadow-sm ring-1 ring-[#CC0000]/30"
                  : "border-slate-200"
              }`}
            >
              {plan.recommended && (
                <span className="absolute right-6 top-6 border border-[#CC0000]/20 bg-[#CC0000]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#CC0000]">
                  Recommended
                </span>
              )}

              <div>
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-[18px] w-[18px] shrink-0 text-[#CC0000]" />
                  <h3 className="text-base font-bold text-slate-900">
                    {plan.name}
                  </h3>
                </div>

                <div className="mt-6 flex items-baseline">
                  <span className="mr-0.5 text-sm font-medium text-slate-400">
                    US
                  </span>
                  <span className="text-4xl font-light text-slate-900">$</span>
                  <span className="text-4xl font-bold tracking-tight text-slate-900">
                    {plan.price}
                  </span>
                </div>

                <p className="mt-2 font-mono text-xs text-slate-500">
                  {plan.billingNote}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-6">
                  <p className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {plan.groupLabel}
                  </p>
                  <ul className="space-y-3">
                    {plan.features.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#CC0000]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                className={`mt-8 w-full cursor-pointer py-3.5 text-center text-xs font-semibold uppercase tracking-wide transition-colors ${
                  plan.recommended
                    ? "bg-[#CC0000] text-white hover:bg-[#A30000]"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Configure Procurement
              </button>
            </div>
          ))}
        </div>

        {/* Regulatory Notice */}
        <div className="mx-auto mt-16 max-w-4xl border-t border-slate-200 pt-8">
          <div className="flex items-start gap-3 text-xs leading-relaxed text-slate-500">
            <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
            <p>
              <span className="font-semibold text-slate-600">
                Regulatory Notice:
              </span>{" "}
              This platform acts exclusively as an independent distribution
              channel delivering authentic security license systems for Canon IP
              Security suites. Brand names, technical titles, logos, and
              associated device properties are owned strictly by Canon Inc.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
