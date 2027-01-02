import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { LogoLockup } from "@/components/brand";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "L’entreprise", href: "#entreprise" },
  { label: "Transit", href: "#transit" },
  { label: "Comment procéder", href: "#processus" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <LogoLockup light />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/75 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="tel:+22890031621"
            className="hidden items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky sm:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Nous appeler
          </a>
          <Button
            variant="outline-light"
            size="icon"
            className="lg:hidden"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-5 py-5 text-navy shadow-soft lg:hidden"
          aria-label="Navigation mobile"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium transition hover:bg-brand-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              >
                {item.label}
              </a>
            ))}
            <a
              href="tel:+22890031621"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-brand-blue px-5 py-3 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              +228 90 03 16 21
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
