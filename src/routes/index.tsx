import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Spectrum } from "@/components/landing/spectrum";
import { Services } from "@/components/landing/services";
import { Intelligence } from "@/components/landing/intelligence";
import { Method } from "@/components/landing/method";
import { Programs } from "@/components/landing/programs";
import { Faq } from "@/components/landing/faq";
import { Briefing } from "@/components/landing/briefing";
import { Footer } from "@/components/landing/footer";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#practice"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:text-navy"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Spectrum />
        <Services />
        <Intelligence />
        <Method />
        <Programs />
        <Faq />
        <Briefing />
      </main>
      <Footer />
    </div>
  );
}
