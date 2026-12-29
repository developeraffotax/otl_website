"use client";
import Accounts from "@/assets/service/Accounts.svg";
import Bookkeeping from "@/assets/service/Bookkeeping.svg";
import CompanyFormation from "@/assets/service/CompanyFormation.svg";
import CompanySecretarial from "@/assets/service/CompanySecretarial.svg";
import CorporationTax from "@/assets/service/CorporationTax.svg";
import Payroll from "@/assets/service/Payroll.svg";
import SelfAssessment from "@/assets/service/SelfAssessment.svg";
import Vat from "@/assets/service/Vat.svg";
import Card from "./Card";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";

const data = [
  {
    img: Accounts.src,
    heading: "Accounts",
    slug: "annual-accounts",
    description:
      "Start your business journey with confidence. We handle the paperwork while you focus on your vision.",
  },
  {
    img: CorporationTax.src,
    heading: "Corporation Tax",
    slug: "corporation-tax",
    description:
      "Managing corporation tax is a crucial yet complex aspect of running a UK-based business. We provide expert Corporation Tax",
  },
  {
    img: SelfAssessment.src,
    heading: "Self Assessment",
    slug: "self-assessment",
    description:
      "Filing your self-assessment tax return can be complex and overwhelming, but with Online Taxation",
  },
  {
    img: CompanySecretarial.src,
    heading: "Company Secretarial",
    slug: "company-secretary",
    description:
      "This service is invaluable in providing peace of mind that the company secretarial aspects of your business ",
  },
  {
    img: Payroll.src,
    heading: "Payroll",
    slug: "payroll-services",
    description:
      "When your business hires its first employee, you must register for PAYE online with HMRC.",
  },
  {
    img: Vat.src,
    heading: "Vat Services",
    slug: "vat-services",
    description:
      "Simplify your VAT registration process with Online Taxation expert-driven VAT registration service.",
  },
  {
    img: Bookkeeping.src,
    heading: "Bookkeeping",
    slug: "bookkeeping-services",
    description:
      "Managing your finances shouldn't be stressful.  we specialize in offering bookkeeping UK services",
  },
  {
    img: CompanyFormation.src,
    heading: "Company Formation",
    slug: "company-formation",
    description:
      "Welcome to Online Taxation, your ultimate solution for limited company formation and seamless UK company registration",
  },
];
const Cards = () => {
  return (
    <section className="pt-6 md:pt-10 bg-transparent overflow-hidden">
      {/* No side padding on phones: the section already has a gutter and the next card peeks in */}
      <div className="mx-auto md:px-10 lg:px-16">
        <Splide
          options={{
            type: "loop",
            perPage: 4,
            perMove: 1,
            gap: "1.5rem",
            pagination: false,
            arrows: true,
            drag: "free",
            snap: true,

            breakpoints: {
              1280: {
                perPage: 3,
                gap: "1rem",
              },
              1024: {
                perPage: 2, // Dropping to 2 earlier looks better on tablets
                gap: "1rem",
              },
              768: {
                perPage: 2,
                gap: "1rem",
                arrows: false, // Cleaner for touch devices
              },
              640: {
                perPage: 1,
                gap: "0.75rem",
                padding: { right: "3rem" }, // Shows a peek of the next card
                arrows: false,
              },
            },
          }}
          aria-label="Services"
        >
          {data.map((item, index) => (
            <SplideSlide key={index} className="pb-4 md:pb-8">
              {/* Bottom padding leaves room for the card shadow */}
              <Card
                img={item.img}
                heading={item.heading}
                description={item.description}
                slug={item.slug}
              />
            </SplideSlide>
          ))}
        </Splide>
      </div>
    </section>
  );
};

export default Cards;
