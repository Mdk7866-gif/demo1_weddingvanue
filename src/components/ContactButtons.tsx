import { FloatingContact } from "@/components/FloatingContact";
import { site, whatsappHref } from "@/lib/site";

export function ContactButtons() {
  return (
    <FloatingContact
      phoneTel={site.phoneTel}
      phoneDisplay={site.phoneDisplay}
      whatsappHref={whatsappHref()}
    />
  );
}
