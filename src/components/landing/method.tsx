const STEPS = [
  {
    n: "01",
    title: "Discover",
    body: "Shadow the front desk, the night shift, and billing. We map the real workflow, not the policy binder.",
  },
  {
    n: "02",
    title: "Architect",
    body: "System of record, interfaces, identity, downtime, and where a model is permitted to speak.",
  },
  {
    n: "03",
    title: "Build",
    body: "Configuration, conversion, custom services, and test scripts written with the people who will click them.",
  },
  {
    n: "04",
    title: "Go-live",
    body: "Command structure, at-the-elbow support, and a defect log that closes the same day.",
  },
  {
    n: "05",
    title: "Operate",
    body: "Optimization, audit, and a quarterly look at whether the intelligence is still earning its keep.",
  },
];

const PLATFORMS = [
  "Epic",
  "Oracle Health",
  "Meditech",
  "athenahealth",
  "eClinicalWorks",
  "ModMed",
  "NextGen",
  "DrChrono",
  "AdvancedMD",
  "Experity",
];

export function Method() {
  return (
    <section id="method" className="bg-paper py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-medium tracking-[0.2em] text-blue uppercase">Method</p>
        <h2 className="font-display mt-3 max-w-2xl text-4xl text-ink sm:text-5xl">
          Five phases. No phase ends in a deck.
        </h2>
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step) => (
            <li key={step.n} className="border-t border-navy pt-5">
              <p className="text-xs tabular-nums tracking-[0.16em] text-blue">{step.n}</p>
              <h3 className="mt-3 text-lg font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray">{step.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 rounded-lg border border-line bg-white px-6 py-6 sm:px-8">
          <p className="text-xs font-medium tracking-[0.16em] text-fog uppercase">Platforms in current work</p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {PLATFORMS.map((name) => (
              <li key={name} className="text-sm font-medium text-navy">
                {name}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-gray">
            Names are systems we implement and extend. They are not endorsements, and we are not a reseller.
          </p>
        </div>
      </div>
    </section>
  );
}
