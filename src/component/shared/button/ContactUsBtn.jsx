"use client";

import PopupButton from "./PopupButton";
import QuoteForm from "../form/QuoteForm";
import { CONTACT_EMAIL } from "@/lib/contact";

const defaultClass =
  "cursor-pointer whitespace-nowrap bg-custom-bg hover:opacity-90 text-white px-8 py-2.5 rounded-lg font-medium transition-all duration-200 shadow-md active:scale-95";

// The close button sits on the navy panel on phones and on the white form from md up.
const closeClass =
  "text-white/80 hover:bg-white/15 hover:text-white md:text-gray-400 md:hover:bg-gray-100 md:hover:text-gray-600";

const points = ["Fixed fees, no hidden costs", "Dedicated UK-based accountant", "100% HMRC compliant"];

// The "Get a Quote" button and the popup it opens. Pass `className` to restyle the button.
// The popup is a navy intro panel beside the form from md up, and a short navy header
// above the form on phones, where the list of points is left out to save height.
const ContactUsBtn = ({ className = defaultClass, label = "Get a Quote" }) => {
  return (
    <PopupButton
      label={label}
      className={className}
      panelClassName="max-w-md md:max-w-3xl bg-white"
      closeClassName={closeClass}
    >
      {(close) => (
        <div className="grid md:grid-cols-[5fr_7fr]">
          <div className="relative flex flex-col overflow-hidden bg-custom-bg px-5 py-5 pr-14 text-left text-white sm:px-8 md:p-8">
            <span aria-hidden="true" className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/5" />
            <span
              aria-hidden="true"
              className="absolute -bottom-20 -left-12 hidden h-56 w-56 rounded-full bg-white/5 md:block"
            />

            <p className="relative hidden w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 md:block">
              Takes less than a minute
            </p>
            <h3 className="relative text-2xl font-bold tracking-tight md:mt-4 md:text-3xl">Get a Quick Quote</h3>
            <p className="relative mt-1.5 text-sm leading-6 text-blue-100 md:mt-3">
              Tell us about your business and we’ll get back to you within 24 hours.
            </p>

            <ul className="relative mt-6 hidden space-y-3 text-sm md:block">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-custom-text">
                    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
                      <path
                        fillRule="evenodd"
                        d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <p className="relative mt-auto hidden pt-8 text-xs leading-5 text-blue-200 md:block">
              Prefer email?{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-white underline underline-offset-2">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>

          <div className="p-5 sm:p-8">
            <QuoteForm variant="popup" onSuccess={close} />
          </div>
        </div>
      )}
    </PopupButton>
  );
};

export default ContactUsBtn;
