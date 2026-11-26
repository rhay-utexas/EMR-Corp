import {
  BrainCircuit,
  Cable,
  ClipboardCheck,
  FileStack,
  GraduationCap,
  Receipt,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const SERVICES = [
  {
    icon: ClipboardCheck,
    title: "Selection & contracting",
    body: "Scripted demos, a total-cost model, and exit language. We will tell you when the incumbent is the right answer.",
  },
  {
    icon: Workflow,
    title: "Implementation",
    body: "Build, conversion, integrated testing, and a go-live command that knows who is on the floor at 06:30.",
  },
  {
    icon: FileStack,
    title: "Optimization",
    body: "Templates, order sets, in-basket design, and the ten clicks nobody defends once they are counted.",
  },
  {
    icon: Cable,
    title: "Interoperability",
    body: "HL7 v2, FHIR R4, X12, DICOM, HIE, and TEFCA-aware exchange. Every interface has an owner and a monitor.",
  },
  {
    icon: BrainCircuit,
    title: "Clinical AI",
    body: "Ambient notes, inbox priority, coding assist, prior auth. Drafts only. A clinician signs, or it does not exist.",
  },
  {
    icon: Receipt,
    title: "Revenue cycle",
    body: "Charge capture, eligibility, and denials traced to the order — not a quarterly slide from the billing vendor.",
  },
  {
    icon: GraduationCap,
    title: "Adoption",
    body: "Role-based training, a super-user network, and at-the-elbow support through the first real Monday.",
  },
  {
    icon: ShieldCheck,
    title: "Trust & audit",
    body: "HIPAA, BAAs, access reviews, downtime, and a model governance pack a compliance officer can file.",
  },
];

export function Services() {
  return (
    <section id="services" className="border-t border-line bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.2em] text-blue uppercase">Services</p>
            <h2 className="font-display mt-3 text-4xl text-ink sm:text-5xl">What we are hired to finish.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-gray">
            Consulting that stops at the recommendation is a different firm. We stay through build, go-live,
            and the first quiet month.
          </p>
        </div>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => (
            <li key={service.title} className="bg-white p-6">
              <service.icon className="size-5 text-blue" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-5 text-base font-medium text-ink">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray">{service.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
