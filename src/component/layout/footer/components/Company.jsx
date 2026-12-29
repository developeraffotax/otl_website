import Link from "next/link";

const Company = () => {
  return (
    <ul className="font-light mt-4 lg:mt-8">
      <li className="mb-1">
        <Link href="/AboutUs" className="inline-block py-1 hover:text-custom-text transition-colors">
          About Us
        </Link>
      </li>
      <li className="mb-1">
        <Link href="/Service" className="inline-block py-1 hover:text-custom-text transition-colors">
          Services
        </Link>
      </li>
      <li className="mb-1">
        <Link href="/Pricing" className="inline-block py-1 hover:text-custom-text transition-colors">
          Pricing
        </Link>
      </li>
      <li className="mb-1">
        <Link href="/Contact" className="inline-block py-1 hover:text-custom-text transition-colors">
          Contact
        </Link>
      </li>
    </ul>
  );
};
export default Company;
