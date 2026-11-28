import { helpBuild } from "@/lib/content";
import Button from "@/components/ui/Button";

/**
 * "Help build Knightalytics" band for the landing page, styled like SponsorInterest.
 * The button opens the organizer Google Form (lib/links.ts) in a new tab.
 */
export default function HelpBuild() {
  return (
    <section id="help-build" className="mx-auto max-w-6xl px-6 pt-20">
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-accent/60 bg-surface/60 px-8 py-7 shadow-[0_0_40px_-12px_#5392c866]">
        <div>
          <p className="text-xl font-extrabold">{helpBuild.title}</p>
          <p className="text-[15px] text-muted">{helpBuild.text}</p>
        </div>
        <Button href={helpBuild.href} newTab>
          {helpBuild.buttonLabel}
        </Button>
      </div>
    </section>
  );
}
