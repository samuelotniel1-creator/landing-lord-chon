import Image from "next/image";
import { MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappUrl } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t-[3px] border-red bg-ink pt-12 pb-28 text-cream/85 sm:pb-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-5 sm:px-8">
        <div>
          <Image src="/img/logo.webp" alt="Lord-Chon" width={1400} height={683} sizes="180px" className="h-auto w-[180px]" />
          <p className="mt-4 flex items-center gap-2">
            <MapPin className="size-4 text-gold" aria-hidden="true" /> Puerto Vallarta, Jalisco
          </p>
        </div>
        <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
          <WhatsAppIcon className="size-5" /> 323 174 8271
        </a>
      </div>
      <p className="mx-auto mt-10 max-w-7xl px-5 text-[0.85rem] text-cream/70 sm:px-8">
        © Lord-Chon. Imágenes ilustrativas. Menú y precios preliminares. Sin afiliación con
        franquicias de anime.
      </p>
    </footer>
  );
}
