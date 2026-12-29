"use client";
import React, { useState } from "react";
import BillingToggle from "./BillingToggle";
import HighlightsList from "./HighlightsList";
import PricingCard from "./PricingCard";
import { PLANS, HIGHLIGHTS } from "./pricingconstants";

function PricingToggle() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div className="flex w-full flex-col items-center pt-6 md:pt-8 bg-custom-bg text-white">
      {/* Billing Toggle */}
      <BillingToggle isAnnual={isAnnual} onToggle={setIsAnnual} />

      {/* Highlights */}
      <HighlightsList highlights={HIGHLIGHTS} />

      {/* Pricing Cards: stacked up to tablets, three equal columns from lg */}
      <div className="grid w-full max-w-6xl grid-cols-1 justify-items-center gap-6 lg:grid-cols-3 lg:items-stretch lg:gap-5 xl:gap-8">
        {PLANS.map((plan, index) => (
          <PricingCard
            key={index}
            plan={plan}
            isAnnual={isAnnual}
            isPopular={index === 1}
            planIndex={index}
          />
        ))}
      </div>
    </div>
  );
}

export default PricingToggle;
