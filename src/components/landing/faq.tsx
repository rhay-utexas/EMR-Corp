import { useState } from "react";
import { Plus } from "lucide-react";

const ITEMS = [
  {
    q: "Do you replace our EHR?",
    a: "No. The system of record stays the system of record. We select it, implement it, optimize it, and build beside it when a gap is real. A second chart is a defect.",
  },
  {
    q: "Which platforms?",
    a: "Epic, Oracle Health, Meditech, athenahealth, eClinicalWorks, ModMed, NextGen, DrChrono, AdvancedMD, Experity, and specialty systems with an interface worth arguing about. We are not a reseller.",
  },
  {
    q: "Do you sell an AI product?",
    a: "We are not a model vendor. We design where a model is allowed to draft, integrate it under your BAA, and govern it. If a custom service is the right tool, we build that service. It still writes back only through the EHR.",
  },
  {
    q: "Is this only for hospitals?",
    a: "No. Independent practices are a core practice, not a courtesy. The statement of work changes with the threshold. The requirement that a clinician signs the record does not.",
  },
  {
    q: "Where does the work happen?",
    a: "Discovery and go-live are on site. Build is remote, with a named principal who answers. United States delivery. Business associate agreements before any PHI moves.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-paper py-20 sm:py-28" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.1fr)]">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-blue uppercase">Questions</p>
          <h2 id="faq-title" className="font-display mt-3 text-4xl text-ink sm:text-5xl">
            Before the first call.
          </h2>
        </div>
        <div className="border-t border-line">
          {ITEMS.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className="border-b border-line">
                <button
                  type="button"
                  className="flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  <span className="text-base font-medium text-ink">{item.q}</span>
                  <Plus
                    className={`size-4 shrink-0 text-blue transition-transform duration-200 ${expanded ? "rotate-45" : ""}`}
                    aria-hidden
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm leading-relaxed text-gray">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
