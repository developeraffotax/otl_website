import Image from "next/image";
import PartnershipImg from "@/assets/aboutUs/partnership.svg";

// The original copy was one long sentence ("We hook…, swap…, stay… and partner…").
// It is the same wording, split at its four clauses so it can be read as a list.
const points = [
  "Hook your books to the newest cloud apps before your competitors even know they exist.",
  "Swap daily tips with bank managers, tax geeks and growth coaches so the advice you hear is fresh, not recycled.",
  "Stay in your corner for the long haul—rainy days, big leaps and every late-night worry in between.",
  "Partner with the sharpest minds in finance so your books, funding and game-plan move in perfect sync.",
];

const Partnership = () => {
  return (
    <section className="bg-custom-bg px-4 md:px-16 xl:px-44 py-12 md:py-16 text-white">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
        <div className="text-center lg:text-left">
          <h2 className="section-title">Our Partnerships</h2>
          <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-12 rounded-full bg-custom-text lg:mx-0" />
          <p className="mt-5 text-base md:text-lg leading-relaxed text-blue-100">
            Great books need great teammates. We team up with the banks, apps
            and advisors you already like—plus a few we&apos;ve road-tested
            ourselves—so your Xero stays slick, your cash-flow forecasts feel
            psychic, and you always have the right expert on speed-dial.
          </p>
        </div>
        <Image src={PartnershipImg} alt="" className="mx-auto h-auto w-60 md:w-72 lg:w-80" />
      </div>

      <h3 className="mt-10 md:mt-12 text-lg md:text-xl font-semibold">Our partnerships enable us to:</h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 sm:block sm:p-5"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-custom-text">
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-5 w-5">
                <path
                  fillRule="evenodd"
                  d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
                  clipRule="evenodd"
                />
              </svg>
            </span>
            <p className="text-sm md:text-[15px] leading-relaxed text-blue-50 sm:mt-4">{point}</p>
          </li>
        ))}
      </ul>

      <div className="mt-10 md:mt-12 border-t border-white/15 pt-8 md:pt-10">
        <p className="mx-auto max-w-4xl text-center text-base md:text-lg leading-relaxed text-blue-100">
          By sticking to our clear vision, friendly mission and hand-picked
          partners, Online Taxation Ltd keeps your books sharp, your evenings
          free and your business ready for whatever the digital world throws at
          it next.
        </p>
      </div>
    </section>
  );
};

export default Partnership;
