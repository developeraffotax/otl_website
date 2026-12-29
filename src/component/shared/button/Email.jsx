const defaultClass =
  "bg-transparent px-5 xl:px-8 py-2 border text-custom-bg rounded-lg hidden md:flex items-center whitespace-nowrap";

// Pass `className` to restyle the link (the phone menu shows it full width).
const Email = ({ className = defaultClass }) => {
  return (
    <a
      href="https://mail.google.com/mail/?view=cm&to=youremail@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      Email Us
    </a>
  );
};

export default Email;
