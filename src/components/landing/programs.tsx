const PROGRAMS = [
  {
    setting: "Orthopedic group",
    shape: "14 providers · 3 sites",
    move: "eClinicalWorks optimization and an ambient note inside the encounter.",
    score: [
      ["Note time", "18 → 11 min"],
      ["After-hours inbox", "Cut by a third"],
      ["Parallel scratch notes", "Retired"],
    ],
  },
  {
    setting: "Urgent care network",
    shape: "9 clinics · occ-med heavy",
    move: "Kiosk identity, standing orders, and same-day coding on athenahealth.",
    score: [
      ["Clean claims", "94% → 98%"],
      ["Door-to-discharge", "Documented, not guessed"],
      ["Workers’ comp packets", "Same visit"],
    ],
  },
  {
    setting: "Freestanding ER",
    shape: "2 sites · no hospital IT",
    move: "Lab, imaging, and a transfer packet that exists before EMS rolls.",
    score: [
      ["Interface defects", "< 2% in week one"],
      ["Transfer packet", "Before departure"],
      ["Downtime drill", "Quarterly, timed"],
    ],
  },
];

const ENGAGEMENTS = [
  {
    name: "Advisory",
    time: "6–10 weeks",
    body: "Current state, selection or a decision to stay, target architecture, and a cost model your board can defend.",
  },
  {
    name: "Build",
    time: "A program, not a sprint",
    body: "Implementation, conversion, or a clinical service written against the EHR’s APIs. We do not stand up a second record.",
  },
  {
    name: "Rescue",
    time: "When the date has slipped",
    body: "A stalled go-live, an interface that drops ADT, or an AI pilot that wrote into the wrong chart. We stabilize, then we redesign.",
  },
];

export function Programs() {
  return (
    <section id="work" className="border-t border-line bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] text-blue uppercase">Scorecards</p>
          <h2 className="font-display mt-3 text-4xl text-ink sm:text-5xl">How a program is measured.</h2>
          <p className="mt-4 text-base leading-relaxed text-gray">
            Illustrative scorecards — the shape of the work, not a client roster and not a promise. Your
            baseline is measured before anyone claims a minute back.
          </p>
        </div>
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <li key={program.setting} className="flex flex-col rounded-lg border border-line bg-paper p-6">
              <p className="text-xs tracking-[0.14em] text-blue uppercase">{program.shape}</p>
              <h3 className="font-display mt-3 text-2xl text-ink">{program.setting}</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray">{program.move}</p>
              <dl className="mt-6 space-y-3 border-t border-line pt-5">
                {program.score.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4">
                    <dt className="text-sm text-gray">{k}</dt>
                    <dd className="text-right text-sm font-medium text-ink tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </ul>

        <div id="engage" className="mt-20">
          <h2 className="font-display text-4xl text-ink sm:text-5xl">Three ways to start.</h2>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENTS.map((item) => (
              <li key={item.name} className="border-t-2 border-navy pt-5">
                <p className="text-xs tracking-[0.16em] text-gray uppercase">{item.time}</p>
                <h3 className="mt-2 text-xl font-medium text-ink">{item.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
