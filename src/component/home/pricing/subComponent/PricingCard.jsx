import React from "react";
import Link from "next/link";
import FeatureList from "./FeatureList";
import { FEATURES } from "./pricingconstants";

function PricingCard({ plan, isAnnual, isPopular, planIndex }) {
  const {
    percentageOff,
    discountedMonthlyPrice,
    monthlyPrice,
    discountedAnnualPrice,
    annualPrice,
    name,
  } = plan;

  const period = isAnnual ? "year" : "month";
  const currentPrice = isAnnual ? annualPrice : monthlyPrice;
  const originalPrice = isAnnual
    ? discountedAnnualPrice
    : discountedMonthlyPrice;

  // Determine which features to show
  const features = [...FEATURES.base];
  if (planIndex >= 1) {
    features.push(...FEATURES.standard);
  }
  if (planIndex === 2) {
    features.push(...FEATURES.premium);
  }

  return (
    <div className="flex h-full w-full max-w-md flex-col lg:max-w-none">
      {/* The banner and the spacer are the same height, so the three cards line up in a row. */}
      {isPopular ? (
        <div className="flex h-11 items-center justify-center rounded-t-3xl bg-custom-text text-xs font-bold uppercase tracking-widest text-white">
          Most Popular
        </div>
      ) : (
        <div className="hidden h-11 lg:block" />
      )}
      <div
        className={`flex flex-1 flex-col items-center bg-white p-6 text-center text-gray-900 shadow-2xl xl:p-8 ${
          isPopular
            ? "rounded-b-3xl border-4 border-t-0 border-custom-text"
            : "rounded-3xl border border-slate-200"
        }`}
      >
        {percentageOff > 0 && (
          <span className="mb-4 rounded-full bg-custom-bg px-4 py-1.5 text-xs font-bold text-white">
            {percentageOff}% OFF
          </span>
        )}
        <h3 className="mb-3 text-xl font-semibold text-custom-bg">{name}</h3>

        {/* The old price sits on its own line so the row never wraps in a narrow card. */}
        <p className="h-5 text-sm text-gray-400 line-through">
          {percentageOff > 0 ? `£${originalPrice}/${period}` : ""}
        </p>
        <p className="mb-6 text-5xl font-bold tracking-tight transition-all duration-200">
          £{currentPrice}
          <span className="text-base font-normal tracking-normal text-gray-500">/{period}</span>
        </p>

        <Link
          href="/Contact"
          className={`mb-6 block w-full rounded-xl px-6 py-3.5 font-semibold text-white transition-opacity hover:opacity-90 ${
            isPopular ? "bg-custom-text" : "bg-custom-bg"
          }`}
        >
          Get Started
        </Link>

        <FeatureList features={features} />
      </div>
    </div>
  );
}

export default PricingCard;
