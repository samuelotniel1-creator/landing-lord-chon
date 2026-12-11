import { CrewSection } from "@/components/crew-section";
import { EventMarquee } from "@/components/event-marquee";
import { Hero } from "@/components/hero";
import { WhatsAppIcon } from "@/components/icons";
import { MenuSection } from "@/components/menu-section";
import { Packages } from "@/components/packages";
import { QuoteProvider } from "@/components/quote-context";
import { QuoteSection } from "@/components/quote-section";
import { RevealObserver } from "@/components/reveal-observer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { whatsappUrl } from "@/lib/site";

export default function Home() {
  return (
    <QuoteProvider>
      <a
        href="#paquetes"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:font-bold focus:text-ink"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <EventMarquee />
        <Packages />
        <MenuSection />
        <CrewSection />
        <QuoteSection />
      </main>
      <SiteFooter />

      <a
        href={whatsappUrl("Hola Lord-Chon, quiero información")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="btn btn-wa fixed right-4 bottom-4 z-30 !size-14 !rounded-full !p-0 sm:right-6 sm:bottom-6"
      >
        <WhatsAppIcon className="size-7" />
      </a>
      <RevealObserver />
    </QuoteProvider>
  );
}
