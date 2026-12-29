import Link from "next/link";
import { CONTACT_EMAIL } from "@/lib/contact";

// The strip along the bottom of the services dropdown.
const Footer = ({ onNavigate }) => {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-gray-200 bg-white px-5 py-3 text-sm">
      <p className="text-gray-500">
        Questions?{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-custom-bg hover:text-custom-text">
          {CONTACT_EMAIL}
        </a>
      </p>
      <Link
        href="/Service"
        onClick={onNavigate}
        className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-custom-bg hover:text-custom-text"
      >
        View all services
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
};

export default Footer;
