import { BUSINESS } from "../../lib/constants";

const weekdayHours = BUSINESS.hours.find((h) => h.days === "Seg — Sex")!.time;

const ITEMS = [
  { value: BUSINESS.rating.value + "★", label: "no Google" },
  { value: BUSINESS.rating.count + "", label: "avaliações" },
  { value: "Guará II", label: BUSINESS.addressRef },
  { value: "Seg–Sex", label: weekdayHours },
];

export default function TrustBar() {
  return (
    <section className="border-y border-luz/8 bg-grafite/40">
      <div className="mx-auto flex max-w-6xl flex-wrap items-stretch divide-luz/8 px-5 sm:px-8 md:divide-x">
        {ITEMS.map((it) => (
          <div
            key={it.label}
            className="flex w-1/2 flex-col justify-center gap-0.5 py-5 md:w-auto md:flex-1 md:items-center md:py-6"
          >
            <span className="font-display text-xl font-semibold text-luz md:text-2xl">
              {it.value}
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.15em] text-fumaca">
              {it.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
