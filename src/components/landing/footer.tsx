import { Wordmark } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-line-dark bg-ink text-mist">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fog">
            EMR, EHR, and clinical AI for independent practices, clinics, urgent care, freestanding emergency
            departments, and hospitals.
          </p>
        </div>
        <div className="text-sm">
          <p className="text-white">marlowclinical.com</p>
          <p className="mt-1 text-fog">Marlow Clinical · EMR Corp</p>
          <p className="mt-4 text-xs text-fog">© {new Date().getFullYear()} Marlow Clinical. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
