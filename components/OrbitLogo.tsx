import Image from "next/image";
import { host } from "@/lib/content";

/**
 * The club logo "in orbit": two rings that spin slowly in opposite directions,
 * each carrying a small body (a gold star and a blue planet).
 * The spinning is pure CSS (.animate-orbit-* in app/globals.css) and stops for
 * visitors who turned on "reduce motion" in their OS settings.
 */
export default function OrbitLogo() {
  return (
    <a
      href={host.url}
      aria-label={`Hosted by ${host.name}`}
      className="group relative mx-auto flex aspect-square w-full max-w-[460px] items-center justify-center"
    >
      {/* Outer ring + gold star */}
      <div className="animate-orbit-slower absolute inset-0 rounded-full border border-dashed border-line">
        <span className="absolute left-1/2 top-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-star shadow-[0_0_16px_4px_#ffc90466]" />
      </div>
      {/* Inner ring + blue planet */}
      <div className="animate-orbit-slow absolute inset-[14%] rounded-full border border-accent/30">
        <span className="absolute bottom-[6%] right-[12%] size-5 rounded-full bg-linear-to-br from-accent-hover to-accent shadow-[0_0_24px_6px_#5392c84d]" />
      </div>
      {/* Glow behind the logo */}
      <div className="absolute inset-[28%] rounded-full bg-accent/10 blur-2xl transition-colors group-hover:bg-accent/20" />

      <div className="relative flex w-[56%] flex-col items-center gap-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">Hosted by</span>
        <Image src={host.logo} alt={host.name} width={1181} height={408} priority className="h-auto w-full" />
      </div>
    </a>
  );
}
