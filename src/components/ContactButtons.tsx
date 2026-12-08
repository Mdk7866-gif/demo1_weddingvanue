import { WhatsAppIcon } from "@/components/social_media_icon/WhatsAppIcon";
import { site, whatsappHref } from "@/lib/site";

export function ContactButtons() {
  return (
    <div className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col gap-2">
      <a
        href={`tel:${site.phoneTel}`}
        aria-label={`Call ${site.phoneDisplay}`}
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1c1915] px-4 text-sm text-[#f6f1e8] shadow-lg"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
          <path
            fill="currentColor"
            d="M7.2 3.8c.4-.4 1-.5 1.5-.3l2.1.9c.5.2.8.7.8 1.3l-.2 2.3c0 .5-.3.9-.7 1.1l-1.2.6a12.4 12.4 0 0 0 5.6 5.6l.6-1.2c.2-.4.6-.7 1.1-.7l2.3-.2c.6 0 1.1.3 1.3.8l.9 2.1c.2.5.1 1.1-.3 1.5l-1.4 1.4c-.4.4-1 .6-1.6.5C10.6 19.8 4.2 13.4 3.4 6.8c-.1-.6.1-1.2.5-1.6l1.4-1.4Z"
          />
        </svg>
        Call
      </a>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Aamari Kothi about a wedding visit"
        className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1f7a4d] px-4 text-sm text-white shadow-lg"
      >
        <WhatsAppIcon className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}
