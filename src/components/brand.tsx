import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
}

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden rounded-xl bg-white", className)}>
      <img
        src="/images/logo-noeud-plat.jpeg"
        alt=""
        className="h-full w-full object-cover object-[center_38%]"
      />
    </span>
  );
}

interface LogoLockupProps {
  light?: boolean;
  className?: string;
}

export function LogoLockup({ light = false, className }: LogoLockupProps) {
  return (
    <a
      href="#top"
      className={cn("group inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue", className)}
      aria-label="NOEUD PLAT Logistique, retour en haut"
    >
      <LogoMark className="h-11 w-16 transition-transform duration-300 group-hover:scale-105" />
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-sm font-extrabold tracking-[0.08em]", light ? "text-white" : "text-navy")}>
          NOEUD PLAT
        </span>
        <span className={cn("mt-1.5 text-[10px] font-semibold tracking-[0.28em]", light ? "text-brand-sky" : "text-brand-blue")}>
          LOGISTIQUE
        </span>
      </span>
    </a>
  );
}
