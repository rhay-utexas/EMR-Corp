import { useState } from "react";

const SETTINGS = [
  {
    id: "independent",
    label: "Independent practice",
    scale: "1–8 clinicians",
    summary: "One specialty, one front desk, no informatics department.",
    body: "The EHR has to match how the physician actually sees patients — not how a hospital build team imagines an office. We run a scripted selection, then design templates, orders, and the inbox so a medical assistant can keep the day moving.",
    systems: ["ModMed", "DrChrono", "athenaOne", "AdvancedMD", "eClinicalWorks"],
    work: [
      "Specialty-fit selection, not a logo shortlist",
      "Eligibility, claims, and a clearinghouse that posts",
      "Results and refill routing with a named owner",
      "Ambient draft notes that land in the encounter",
    ],
  },
  {
    id: "clinic",
    label: "Multi-site clinic",
    scale: "Shared patients, uneven adoption",
    summary: "One record. Several buildings. A medical director who is tired of workarounds.",
    body: "Growth by acquisition usually means three logins and a spreadsheet census. We decide what is truly one instance, what stays federated, and how referrals, charge capture, and privileges stay coherent across sites.",
    systems: ["athenahealth", "NextGen", "eClinicalWorks", "Epic Community Connect"],
    work: [
      "Single chart versus a governed federation",
      "Super-user network and role-based training",
      "Referral loops that close",
      "Denial patterns tied back to the template",
    ],
  },
  {
    id: "urgent",
    label: "Urgent care",
    scale: "Throughput is the product",
    summary: "If documentation is the bottleneck, the waiting room is the metric.",
    body: "Occupational medicine, virtual queues, and discharge in minutes. Standing orders and identity from kiosk to chart have to be boringly reliable. Coding happens at the door, not three days later in a back office.",
    systems: ["Experity", "eClinicalWorks", "athenahealth", "DocuTAP-class builds"],
    work: [
      "Workers’ comp and occ-med packets",
      "Kiosk identity bound to the correct chart",
      "Standing orders and discharge instructions",
      "Same-day coding without a second system",
    ],
  },
  {
    id: "fsed",
    label: "Freestanding ER",
    scale: "Emergency medicine, no hospital IT shop",
    summary: "EMTALA-aware charting, transfer packets, and a medical director’s QA — on a clinic budget.",
    body: "A freestanding emergency department charts like a hospital and staffs like a practice. Radiology, lab, and EMS transfer cannot depend on a ticket queue in another state. Downtime is a paper protocol, rehearsed.",
    systems: ["MEDHOST", "Epic", "Oracle Health", "specialty ED builds"],
    work: [
      "Transfer packet assembled before the ambulance leaves",
      "Lab and imaging interfaces with a named on-call",
      "Provider QA and medical-director review queues",
      "Downtime forms that match the electronic chart",
    ],
  },
  {
    id: "hospital",
    label: "Hospital",
    scale: "Enterprise record, nursing load, an AI committee",
    summary: "Optimization, cutover, and models that are allowed to say nothing.",
    body: "We work inside Epic, Oracle Health, and Meditech — orders, nursing documentation, the interface engine, and the archive of whatever you are leaving behind. Clinical AI is a governed change, with a sign-off path and a way to turn it off.",
    systems: ["Epic", "Oracle Health", "Meditech Expanse", "interface engines"],
    work: [
      "Build optimization and command-center signals",
      "Inpatient ambient notes with local validation",
      "Cutover, reconciliation, and a legal archive",
      "Model governance the board can read",
    ],
  },
] as const;

export function Spectrum() {
  const [active, setActive] = useState<(typeof SETTINGS)[number]["id"]>("independent");
  const current = SETTINGS.find((s) => s.id === active) ?? SETTINGS[0];

  return (
    <section id="practice" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-blue uppercase">Who we serve</p>
          <h2 className="font-display mt-3 text-4xl leading-tight text-ink sm:text-5xl">
            The same standard. A different build for every threshold.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray sm:text-lg">
            A solo orthopedist and a 400-bed hospital do not need the same statement of work. They do need
            someone who has argued with both.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
          <div role="tablist" aria-label="Practice setting" className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
            {SETTINGS.map((setting) => {
              const selected = setting.id === active;
              return (
                <button
                  key={setting.id}
                  type="button"
                  role="tab"
                  id={`tab-${setting.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${setting.id}`}
                  onClick={() => setActive(setting.id)}
                  className={`min-h-11 shrink-0 rounded-md border px-4 py-3 text-left transition-colors duration-150 lg:w-full ${
                    selected
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-white text-ink hover:border-blue"
                  }`}
                >
                  <span className="block text-sm font-medium">{setting.label}</span>
                  <span className={`mt-0.5 block text-xs ${selected ? "text-mist" : "text-gray"}`}>
                    {setting.scale}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            className="rounded-lg border border-line bg-white p-6 sm:p-8"
          >
            <p className="text-xs font-medium tracking-[0.16em] text-blue uppercase">{current.scale}</p>
            <h3 className="font-display mt-3 text-3xl text-ink">{current.summary}</h3>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray">{current.body}</p>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-fog uppercase">Systems we sit in</p>
                <ul className="mt-3 space-y-2">
                  {current.systems.map((system) => (
                    <li key={system} className="text-sm text-ink">
                      {system}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium tracking-[0.16em] text-fog uppercase">Typical scope</p>
                <ul className="mt-3 space-y-2">
                  {current.work.map((item) => (
                    <li key={item} className="text-sm leading-relaxed text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
