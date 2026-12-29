import Image from "next/image";
import visionImage from "@/assets/aboutUs/value.svg";
import missionImage from "@/assets/aboutUs/mission.svg";

// Each card's accent matches the block behind its picture: red for Vision, navy for Mission.
const items = [
  {
    title: "Our Vision",
    image: visionImage,
    accent: "bg-custom-text",
    text: "We want every UK business owner to feel as confident about their numbers as they do about their craft. That means accounting that is clear, digital and always up to date, with an accountant who knows your name and answers in plain English. Whatever HMRC changes next, our clients are ready for it before the deadline, not after.",
  },
  {
    title: "Our Mission",
    image: missionImage,
    accent: "bg-custom-bg",
    text: "We exist to take the “ugh” out of your books. Our UK-based crew pairs friendly humans with the smartest cloud tech—Xero, QuickBooks and a few secret shortcuts—to give you spot-on numbers, bank-level security and next-step advice in plain English. From first invoice to year-end close, we’re the extra teammate who keeps everything tidy, timely and ready for growth.",
  },
];

const VisionMission = () => {
  return (
    <section className="bg-linear-to-r from-blue-50 via-blue-50 to-white px-4 md:px-16 xl:px-44 pt-6 pb-10 md:pt-8 md:pb-14">
      {/* Capped so the pictures are never stretched past their real size on very wide screens */}
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:gap-8">
        {items.map((item) => (
          <article
            key={item.title}
            className="relative flex flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white p-5 pt-7 shadow-sm sm:p-6 sm:pt-8 lg:p-8 lg:pt-10"
          >
            <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1.5 ${item.accent}`} />
            <Image src={item.image} alt="" className="h-auto w-full" />
            <h2 className="section-title mt-6 text-custom-bg">{item.title}</h2>
            <span aria-hidden="true" className={`mt-3 h-1 w-12 rounded-full ${item.accent}`} />
            <p className="mt-4 text-gray-600 text-base lg:text-lg leading-relaxed">{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default VisionMission;
