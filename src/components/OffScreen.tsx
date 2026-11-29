import Image from "next/image";
import { portfolio } from "@/data/portfolio";

export function OffScreen() {
  return (
    <section
      className="border-t-2 border-rule py-8 sm:py-10"
      aria-labelledby="off-screen-heading"
    >
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-hair pb-3">
        <h2
          id="off-screen-heading"
          className="text-lg font-medium leading-tight sm:text-xl"
        >
          Off Screen
        </h2>
        <p className="font-mono text-[0.65rem] font-bold tracking-[0.22em] text-muted sm:text-xs">
          LIFE &amp; HOBBIES
        </p>
      </div>

      <ul
        aria-label="Life and hobbies photos"
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent md:grid md:grid-cols-3 md:overflow-visible md:pb-0 lg:grid-cols-5"
      >
        {portfolio.offScreen.map((photo) => (
          <li
            key={photo.src}
            className="w-[72%] max-w-[16rem] shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-hair bg-muted/20">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 72vw"
                className="object-cover transition-transform duration-300 hover:scale-[1.03]"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
