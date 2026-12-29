import PricingToggle from "./subComponent/PricingToggle";

// `hideHeading` is for /Pricing, where the page already opens with its own "Our Pricing" title.
const Pricing = ({ hideHeading = false }) => {
  return (
    <div className="bg-custom-bg flex flex-col text-gray-100 px-4 md:px-16 xl:px-40 py-8 md:py-12 items-center">
      {!hideHeading && <h2 className="text-2xl md:text-3xl 2xl:text-4xl">Our Pricing</h2>}
      <p className="text-center">Choose a Plan that Suits Your Business</p>

      <PricingToggle />
    </div>
  );
};

export default Pricing;
