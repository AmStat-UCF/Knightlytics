import { about, event } from "@/lib/content";
import Button from "@/components/ui/Button";
import OrbitLogo from "@/components/OrbitLogo";
import Countdown from "@/components/Countdown";

/**
 * Top of the simple landing page (shown while site.showFullSite is false in lib/content.ts):
 * event name, About, the two buttons, date, and the AmStat UCF logo in orbit.
 * app/page.tsx adds a short FAQ and the "help build" + sponsor bands below it.
 */
export default function Landing() {
  return (
    <section id="top" className="bg-nebula relative overflow-hidden border-b border-line">
      {/* Starfield layer (decorative) */}
      {/* The mask fades the stars out behind the text on the left so it stays easy to read */}
      <div
        aria-hidden
        className="bg-stars absolute inset-0 opacity-80 [mask-image:linear-gradient(to_right,transparent_5%,black_55%)]"
      />

      {/* Planet horizon: a huge glowing circle whose top edge curves across the bottom
          of the hero, a nod to the bell curve in the AmStat logo */}
      <div
        aria-hidden
        className="absolute left-1/2 top-[88%] aspect-square w-[220%] -translate-x-1/2 rounded-[50%] border-t border-accent/50 bg-bg-alt shadow-[0_-30px_120px_-20px_#5392c855] md:top-[82%] md:w-[160%]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-36 pt-20 md:grid-cols-2 md:pb-44 md:pt-28">
        {/* Left: name, About, buttons */}
        <div className="flex min-w-0 flex-col gap-8">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent md:text-sm">
            <span className="text-star">✦</span> UCF&apos;s datathon · {event.year}
          </span>

          <h1 className="-mt-2 text-6xl font-black uppercase leading-[0.9] [font-stretch:75%] sm:text-7xl lg:text-8xl">
            {event.nameParts[0]}
            <span className="block bg-linear-to-r from-accent-hover via-accent to-[#7b9cb8] bg-clip-text text-transparent">
              {event.nameParts[1]}
            </span>
          </h1>

          <div id="about" className="flex flex-col gap-4">
            <h2 className="font-mono text-sm uppercase tracking-widest text-accent">{about.heading}</h2>
            {about.paragraphs.map((p) => (
              <p key={p} className="max-w-xl text-lg text-text-soft">
                {p}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap gap-3.5">
            <Button href={event.registerUrl} newTab size="lg">
              {event.registerLabel}
            </Button>
            <Button href={event.learnMoreUrl} size="lg" variant="outline">
              Learn More
            </Button>
          </div>

          {/* MLH: show the date (at least the month) and when to come back for details */}
          <dl className="grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-sm">
            <dt className="uppercase tracking-widest text-muted">Launch</dt>
            <dd>{event.dates}</dd>
            <dt className="uppercase tracking-widest text-muted">Base</dt>
            <dd>{event.location}</dd>
            <dt className="uppercase tracking-widest text-muted">Briefing</dt>
            <dd className="text-text-soft">Full details drop {event.detailsReleaseDate}</dd>
          </dl>
        </div>

        {/* Right: AmStat UCF logo in orbit + mission-control countdown */}
        <div className="flex min-w-0 flex-col gap-6">
          <OrbitLogo />
          <div className="mx-auto w-full max-w-[460px]">
            <Countdown target={event.countdownTo} />
          </div>
        </div>
      </div>
    </section>
  );
}
