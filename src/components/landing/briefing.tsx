import { useState, type FormEvent, type ReactNode } from "react";

const SETTINGS = [
  "Independent practice",
  "Multi-site clinic",
  "Urgent care",
  "Freestanding ER",
  "Hospital",
  "Other",
];

type Fields = {
  name: string;
  role: string;
  organization: string;
  setting: string;
  ehr: string;
  email: string;
  need: string;
};

const EMPTY: Fields = {
  name: "",
  role: "",
  organization: "",
  setting: "Independent practice",
  ehr: "",
  email: "",
  need: "",
};

export function Briefing() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState(false);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = "Enter your name.";
    if (fields.organization.trim().length < 2) next.organization = "Enter the organization.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) next.email = "Enter a valid email.";
    if (fields.need.trim().length < 12) next.need = "A sentence on the problem is enough.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSent(true);
  }

  return (
    <section id="briefing" className="bg-navy py-20 text-white sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-mist uppercase">Briefing</p>
          <h2 className="font-display mt-3 text-4xl leading-tight sm:text-5xl">
            Tell us the site, the system, and what is breaking.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-mist">
            A principal replies within one business day. If we are the wrong firm, we will say so.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <div>
              <dt className="text-fog">Domain</dt>
              <dd className="mt-1 text-white">marlowclinical.com</dd>
            </div>
            <div>
              <dt className="text-fog">Firm</dt>
              <dd className="mt-1 text-white">Marlow Clinical</dd>
            </div>
            <div>
              <dt className="text-fog">Delivery</dt>
              <dd className="mt-1 text-white">United States · on site for go-live, remote for build</dd>
            </div>
          </dl>
        </div>

        {sent ? (
          <div className="rounded-lg border border-line-dark bg-panel p-8" role="status">
            <p className="text-xs tracking-[0.16em] text-mist uppercase">Request noted</p>
            <h3 className="font-display mt-3 text-3xl">We’ll reply to {fields.email.trim()}.</h3>
            <p className="mt-4 text-sm leading-relaxed text-mist">
              {fields.organization.trim()} · {fields.setting}
              {fields.ehr.trim() ? ` · ${fields.ehr.trim()}` : ""}. This preview keeps the request on this
              device only — it is not transmitted.
            </p>
            <button
              type="button"
              className="mt-8 inline-flex h-11 items-center rounded-md border border-white/25 px-4 text-sm text-white transition-transform duration-150 active:scale-[0.96]"
              onClick={() => {
                setSent(false);
                setFields(EMPTY);
              }}
            >
              Submit another
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="rounded-lg border border-line-dark bg-panel p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name}>
                <input
                  className={`${inputClass} h-12`}
                  value={fields.name}
                  autoComplete="name"
                  onChange={(e) => update("name", e.target.value)}
                />
              </Field>
              <Field label="Role" error={errors.role}>
                <input
                  className={`${inputClass} h-12`}
                  value={fields.role}
                  autoComplete="organization-title"
                  placeholder="CMIO, owner, practice manager"
                  onChange={(e) => update("role", e.target.value)}
                />
              </Field>
              <Field label="Organization" error={errors.organization}>
                <input
                  className={`${inputClass} h-12`}
                  value={fields.organization}
                  autoComplete="organization"
                  onChange={(e) => update("organization", e.target.value)}
                />
              </Field>
              <Field label="Setting" error={errors.setting}>
                <select
                  className={`${inputClass} h-12`}
                  value={fields.setting}
                  onChange={(e) => update("setting", e.target.value)}
                >
                  {SETTINGS.map((setting) => (
                    <option key={setting} value={setting}>
                      {setting}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="EHR in use" error={errors.ehr} className="sm:col-span-2">
                <input
                  className={`${inputClass} h-12`}
                  value={fields.ehr}
                  placeholder="Epic, eCW, none yet…"
                  onChange={(e) => update("ehr", e.target.value)}
                />
              </Field>
              <Field label="Email" error={errors.email} className="sm:col-span-2">
                <input
                  className={`${inputClass} h-12`}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={fields.email}
                  onChange={(e) => update("email", e.target.value)}
                />
              </Field>
              <Field label="What needs to change" error={errors.need} className="sm:col-span-2">
                <textarea
                  className={`${inputClass} min-h-32 py-3`}
                  value={fields.need}
                  onChange={(e) => update("need", e.target.value)}
                />
              </Field>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-fog">
                Preview only. Nothing is sent to a server or stored off this device.
              </p>
              <button
                type="submit"
                className="inline-flex h-12 shrink-0 items-center justify-center rounded-md bg-white px-5 text-sm font-medium text-navy transition-transform duration-150 ease-out active:scale-[0.96]"
              >
                Request a briefing
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-md border border-line-dark bg-navy px-3 text-sm text-white outline-none transition-colors duration-150 placeholder:text-fog focus:border-signal";

function Field({
  label,
  error,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-xs font-medium tracking-[0.12em] text-fog uppercase">{label}</span>
      {children}
      {error ? <span className="mt-1.5 block text-xs text-white">{error}</span> : null}
    </label>
  );
}
