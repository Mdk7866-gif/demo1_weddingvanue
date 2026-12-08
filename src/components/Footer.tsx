import Link from "next/link";
import { FacebookIcon } from "@/components/social_media_icon/FacebookIcon";
import { InstagramIcon } from "@/components/social_media_icon/InstagramIcon";
import { LinkedInIcon } from "@/components/social_media_icon/LinkedInIcon";
import { footerNav, site } from "@/lib/site";

const socials = [
  { href: site.social.instagram, label: "Instagram (demo placeholder)", Icon: InstagramIcon },
  { href: site.social.facebook, label: "Facebook (demo placeholder)", Icon: FacebookIcon },
  { href: site.social.linkedin, label: "LinkedIn (demo placeholder)", Icon: LinkedInIcon },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#e4d9c8] bg-[#1c1915] text-[#f6f1e8]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl">Aamari Kothi</p>
          <p className="mt-2 text-sm text-[#d9cbb8]">Wedding estate · Chandwaji, Jaipur</p>
          <address className="mt-4 space-y-1 text-sm not-italic text-[#efe6d8]">
            {site.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-4 text-sm text-[#d9cbb8]">{site.hours}</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#c4a574]">Visit</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`tel:${site.phoneTel}`} className="hover:text-[#c4a574]">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-[#c4a574]">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.mapUrl} className="hover:text-[#c4a574]" target="_blank" rel="noopener noreferrer">
                {site.mapLabel}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#c4a574]">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-[#c4a574]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#c4a574]">Social</p>
          <ul className="mt-4 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-11 w-11 place-items-center rounded-full border border-[#3f3830] text-[#f6f1e8] hover:border-[#c4a574] hover:text-[#c4a574]"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs leading-5 text-[#b7aa98]">
            Social icons link to platform homepages until real profiles are added.
          </p>
        </div>
      </div>
      <div className="border-t border-[#3f3830] px-4 py-5 text-center text-xs leading-5 text-[#b7aa98] sm:px-6">
        {site.demoNote}
      </div>
    </footer>
  );
}
