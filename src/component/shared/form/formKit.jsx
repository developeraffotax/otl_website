"use client";
// Pieces shared by the three enquiry forms: QuoteForm, GetStarted and contact/postHero/form/Form.
import axios from "axios";
import { toast } from "react-toastify";
import { HONEYPOT_FIELD } from "@/lib/formOptions";

// text-base on phones stops iOS Safari zooming the page when a field is focused.
export const inputClass =
  "w-full rounded-md border border-gray-300 bg-white px-3.5 py-3 text-base md:text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-custom-bg focus:ring-2 focus:ring-custom-bg/20 aria-invalid:border-red-500";

export const EMAIL_RULES = {
  required: "Email is required",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    message: "Enter a valid email address",
  },
};

export const FieldError = ({ id, error }) => {
  if (!error) return null;
  return (
    <p
      id={id}
      role="alert"
      className="mt-1.5 flex items-center gap-1.5 rounded-md bg-red-50 px-2.5 py-1.5 text-left text-xs font-medium text-red-700"
    >
      <svg className="h-3.5 w-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
          clipRule="evenodd"
        />
      </svg>
      {error.message || "This field is required"}
    </p>
  );
};

// People never see this field. Bots fill it in, and the API drops what they send.
export const Honeypot = ({ register }) => (
  <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
    <label>
      Leave this field empty
      <input type="text" tabIndex={-1} autoComplete="off" {...register(HONEYPOT_FIELD)} />
    </label>
  </div>
);

/**
 * Post a form to one of the /api enquiry routes and report the result as a toast.
 * Field errors sent back by the API are shown under their fields through `setError`.
 * @returns {Promise<boolean>} true when the enquiry was accepted
 */
export async function submitEnquiry(url, data, setError) {
  try {
    const response = await axios.post(url, data);
    toast.success(response.data.message);
    return true;
  } catch (error) {
    const body = error.response?.data;
    if (body?.errors) {
      for (const [name, message] of Object.entries(body.errors)) {
        setError(name, { type: "server", message });
      }
    }
    toast.error(body?.message || "We couldn't send your message. Check your connection and try again.");
    return false;
  }
}
