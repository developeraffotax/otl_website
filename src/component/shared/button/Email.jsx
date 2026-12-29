import { CONTACT_EMAIL } from "@/lib/contact";

const defaultClass =
  "bg-transparent px-5 xl:px-7 py-2 border border-custom-bg text-custom-bg font-medium rounded-lg hidden md:flex items-center whitespace-nowrap hover:bg-blue-100/60 transition-colors";

// Pass `className` to restyle the link (the phone menu shows it full width).
const Email = ({ className = defaultClass }) => {
  return (
    <a
      href={`https://mail.google.com/mail/?view=cm&to=${CONTACT_EMAIL}`}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      Email Us
    </a>
  );
};

export default Email;
