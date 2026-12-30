import { Logo } from "@/components/layout/logo";
import { CONTACT, FOOTER_SHOP_LINKS } from "@/lib/site";
import Link from "next/link";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C17.88 5 12 5 12 5s-5.88 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C6.12 19 12 19 12 19s5.88 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.5v-7l6 3.5-6 3.5z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.75a8.18 8.18 0 0 0 4.77 1.52V6.82a4.85 4.85 0 0 1-1-.13z" />
    </svg>
  );
}

const COPYRIGHT_YEAR = 2026;

export default function Footer() {
  return (
    <footer className="bg-daura-burgundy text-white">
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8 md:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <Logo variant="light" />

          <div className="flex flex-wrap gap-8 text-[11px] tracking-[0.2em] uppercase sm:gap-12">
            {FOOTER_SHOP_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-opacity hover:opacity-80"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="w-full max-w-md lg:max-w-sm">
            <p className="mb-3 font-serif text-lg text-white">
              Join our style community
            </p>
            <form className="flex flex-col gap-2 sm:flex-row" action="#">
              <input
                type="email"
                placeholder="Your email address"
                className="min-w-0 flex-1 rounded-sm border border-white/30 bg-daura-cream px-4 py-2.5 text-sm text-daura-charcoal placeholder:text-daura-muted outline-none focus:border-white"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="shrink-0 border border-white px-5 py-2.5 text-[10px] font-medium tracking-[0.2em] uppercase transition-colors hover:bg-white hover:text-daura-burgundy"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-white/20 pt-8 sm:flex-row">
          <p className="text-xs text-white/75">
            © {COPYRIGHT_YEAR} D&apos;aura. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/theaura.label_/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/90 transition-opacity hover:opacity-70"
              aria-label="Instagram"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="text-white/90 transition-opacity hover:opacity-70"
              aria-label="TikTok"
            >
              <TikTokIcon className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="text-white/90 transition-opacity hover:opacity-70"
              aria-label="YouTube"
            >
              <YoutubeIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-daura-footer-deep px-4 py-6 text-white/80">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-4 text-xs sm:flex-row sm:justify-between md:px-8">
          <div>
            <p className="font-medium uppercase tracking-wide">Shop</p>
            <p className="mt-1 text-white/70">Sizes 6 to 12 (S to L)</p>
          </div>
          <div className="sm:text-right">
            <p>Instagram: {CONTACT.instagram}</p>
            <p className="mt-1">WhatsApp: {CONTACT.whatsapp}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
