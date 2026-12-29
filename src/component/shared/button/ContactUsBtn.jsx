"use client";

import PopupButton from "./PopupButton";
import QuoteForm from "../form/QuoteForm";

const defaultClass =
  "cursor-pointer whitespace-nowrap bg-custom-bg hover:opacity-90 text-white px-8 py-2.5 rounded-lg font-medium transition-all duration-200 shadow-md active:scale-95";

// The "Get a Quote" button and the popup it opens. Pass `className` to restyle the button.
const ContactUsBtn = ({ className = defaultClass, label = "Get a Quote" }) => {
  return (
    <PopupButton label={label} className={className} panelClassName="max-w-lg bg-white p-5 sm:p-8 md:p-10">
      {(close) => (
        <>
          <div className="mb-6 pr-10 text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight mb-2">
              Get a Quick <span className="text-custom-bg">Quote</span>
            </h3>
            <p className="text-gray-500 text-sm">
              Tell us about your project and we’ll get back to you within 24 hours.
            </p>
          </div>

          <QuoteForm onSuccess={close} />
        </>
      )}
    </PopupButton>
  );
};

export default ContactUsBtn;
