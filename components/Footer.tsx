import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { flags, site } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services & Pricing" },
  ...(flags.showWork ? [{ href: "/work/", label: "Work" }] : []),
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Get a Free Quote" },
];

const socials = [
  { href: site.social.facebook, label: "Facebook", Icon: Facebook },
  { href: site.social.instagram, label: "Instagram", Icon: Instagram },
  { href: site.social.linkedin, label: "LinkedIn", Icon: Linkedin },
].filter((s) => s.href);

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-white">
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" aria-label="FoundOnlineNow — home" className="inline-block rounded-lg">
            <Logo />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted">
            Fast, modern, SEO-ready websites for businesses that deserve to be
            found — built in days, owned outright.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-ink">Pages</h2>
          <ul className="mt-4 space-y-2.5">
            {nav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md text-sm text-muted transition-colors hover:text-brand-deep"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-ink">Contact</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-muted">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 rounded-md transition-colors hover:text-brand-deep"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {site.email}
              </a>
            </li>
            {site.phone && (
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 rounded-md transition-colors hover:text-brand-deep"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {site.phone}
                </a>
              </li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-ink">Follow</h2>
          <ul className="mt-4 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-muted transition-colors hover:border-brand-softer hover:text-brand-deep"
                  aria-label={label}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/70">
        <div className="container-site flex flex-col items-start justify-between gap-2 py-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Websites that get found — nationwide and worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
