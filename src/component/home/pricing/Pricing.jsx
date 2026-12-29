import PricingToggle from "./subComponent/PricingToggle";

// `hideHeading` is for /Pricing, where the page already opens with its own "Our Pricing" title.
const Pricing = ({ hideHeading = false }) => {
  return (
    <div className="bg-custom-bg flex flex-col text-gray-100 px-4 md:px-16 xl:px-44 py-12 md:py-16 items-center">
      {!hideHeading && <h2 className="section-title text-white mb-2">Our Pricing</h2>}
      <p className="text-center text-blue-100 md:text-lg">Choose a Plan that Suits Your Business</p>

      <PricingToggle />
    </div>
  );
};

export default Pricing;
