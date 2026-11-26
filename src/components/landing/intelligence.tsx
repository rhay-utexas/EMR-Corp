const LAYERS = [
  {
    name: "Ambient documentation",
    where: "Inside the encounter",
    rule: "The draft is a note the clinician edits and signs. It is not a second chart, and it is not stored as the legal record until signed.",
  },
  {
    name: "Inbox & results",
    where: "Priority, not autopilot",
    rule: "Abnormal results surface with the source value attached. Nothing is closed, routed away, or reassured without a person.",
  },
  {
    name: "Coding & prior auth",
    where: "Suggestion with an audit trail",
    rule: "Suggested codes cite the documentation that supports them. Prior-auth packets are assembled; they are not submitted unseen.",
  },
  {
    name: "Deterioration signals",
    where: "Inpatient, locally validated",
    rule: "A sepsis or deterioration model ships only after your data, your thresholds, and a named clinical owner. Silence is an acceptable output.",
  },
];

export function Intelligence() {
  return (
    <section id="intelligence" className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-mist uppercase">Clinical intelligence</p>
            <h2 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">
              AI that knows which system is allowed to be right.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-mist">
              The EHR remains the system of record. Models draft, rank, and assemble. They do not file, bill,
              or reassure. Every deployment has a BAA, a minimum necessary data set, a way to turn it off, and
              a human whose signature is the only one that counts.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-mist">
              {[
                "No shadow record and no copy-paste into a vendor cloud “just to try it.”",
                "Prompt, model, and version are logged with the encounter.",
                "PHI stays inside the boundary your compliance officer already signed.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <ol className="divide-y divide-line-dark border-y border-line-dark">
            {LAYERS.map((layer, index) => (
              <li key={layer.name} className="grid gap-2 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                <p className="text-xs tracking-[0.16em] text-fog uppercase">
                  <span className="tabular-nums">0{index + 1}</span>
                  <span className="mt-1 block text-sm tracking-normal text-white normal-case">{layer.where}</span>
                </p>
                <div>
                  <h3 className="text-base font-medium">{layer.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{layer.rule}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
