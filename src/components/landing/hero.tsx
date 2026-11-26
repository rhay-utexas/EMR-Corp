const STACK = [
  { k: "Chart", v: "Epic · Oracle Health · Meditech · athena · eCW" },
  { k: "Bus", v: "HL7 v2 · FHIR R4 · X12 · DICOM" },
  { k: "Intelligence", v: "Ambient · CDS · coding · prior auth" },
  { k: "Governance", v: "BAA · audit · human sign-off" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.16]" aria-hidden>
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
              <path d="M32 0H0V32" fill="none" stroke="#8FB4E8" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
        <div>
          <p className="rise rise-1 text-xs font-medium tracking-[0.22em] text-mist uppercase">
            Marlow Clinical · marlowclinical.com
          </p>
          <h1 className="rise rise-2 font-display mt-5 max-w-xl text-[2.6rem] leading-[1.05] font-medium tracking-[-0.03em] text-white sm:text-6xl sm:leading-[1.02]">
            EMR, EHR, and clinical AI for sites that cannot miss go-live.
          </h1>
          <p className="rise rise-3 mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
            We specify, implement, and extend the system of record for independent practices, multi-site
            clinics, urgent care, freestanding emergency departments, and hospitals. Intelligence sits in the
            chart — never beside it, never instead of it.
          </p>
          <div className="rise rise-4 mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#briefing"
              className="inline-flex h-12 items-center justify-center rounded-md bg-signal px-5 text-sm font-medium text-white transition-transform duration-150 ease-out active:scale-[0.96]"
            >
              Request a briefing
            </a>
            <a
              href="#practice"
              className="inline-flex h-12 items-center justify-center rounded-md border border-white/25 px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10"
            >
              See the practice range
            </a>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line-dark pt-8 sm:grid-cols-4">
            {[
              ["14", "EHR platforms in production work"],
              ["1 → 600", "Clinicians, office to hospital"],
              ["FHIR R4", "Plus HL7 v2, X12, and DICOM"],
              ["Signed", "Every model output a clinician owns"],
            ].map(([stat, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl text-white">{stat}</dt>
                <dd className="mt-1 text-xs leading-snug text-fog">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="rise rise-3 rounded-lg border border-line-dark bg-panel/90 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-signal" aria-hidden />
              <p className="text-xs tracking-[0.16em] text-fog uppercase">Interface map</p>
            </div>
            <p className="text-xs text-fog">marlow / live stack</p>
          </div>
          <ol className="mt-5 divide-y divide-line-dark">
            {STACK.map((row, i) => (
              <li key={row.k} className="flex gap-4 py-4">
                <span className="w-5 pt-0.5 text-xs text-fog tabular-nums">0{i + 1}</span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-white">{row.k}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{row.v}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-2 border-t border-line-dark pt-4 text-xs leading-relaxed text-fog">
            Every layer has an owner. If it can drop a message, it has a monitor. Intelligence never
            becomes a second chart.
          </p>
        </div>
      </div>
    </section>
  );
}
