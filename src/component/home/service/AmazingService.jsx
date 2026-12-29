import Cards from "./Cards/Cards";

const AmazingService = () => {
  return (
    <div className="w-full px-4 md:px-16 xl:px-44 pt-12 pb-4 md:pt-16 md:pb-6 z-50 bg-linear-to-r from-blue-50 via-blue-50 to-white items-center justify-center content-center text-center">
      <div className="w-full md:w-2/3 text-center mx-auto">
        <h2 className="section-title text-custom-bg mb-3">
          Our Amazing Services
        </h2>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          Welcome to our all-inclusive professional Accountancy service
          portfolio, designed to satisfy the various financial requirements of
          individuals, partnerships, limited liability programs, sole traders,
          and limited corporations across the United Kingdom
        </p>
      </div>
      <Cards />
    </div>
  );
};

export default AmazingService;
