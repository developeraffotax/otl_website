"use client";
import { useId } from "react";
import { useForm } from "react-hook-form";
import personImg from "@/assets/home/hero/personImg.svg";
import { TURNOVER_OPTIONS } from "@/lib/formOptions";
import { EMAIL_RULES, FieldError, Honeypot, inputClass, submitEnquiry } from "./formKit";

// Renders the fields only. The caller supplies the card around it (the home
// hero and the "Get a Quote" popup both do), so there is a single border.
// `variant="popup"` shows the field labels, drops the figure and uses the red button.
const QuoteForm = ({ onSuccess, variant = "hero" }) => {
  const popup = variant === "popup";
  const labelClass = popup ? "mb-1.5 block text-left text-sm font-medium text-gray-700" : "sr-only";
  // The form can be on the page twice (home hero plus the popup), so the field ids are per instance.
  const id = useId();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    const sent = await submitEnquiry("/api/contact", data, setError);
    if (!sent) return;
    reset();
    onSuccess?.();
  };

  return (
    <div className="flex items-end gap-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className={`relative flex min-w-0 flex-1 flex-col ${popup ? "gap-3.5" : "gap-4"}`}
      >
        <Honeypot register={register} />

        <div>
          <label htmlFor={`${id}-name`} className={labelClass}>
            Full name
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="name"
            placeholder={popup ? "Jane Smith" : "Enter Full Name"}
            aria-invalid={errors.name ? "true" : undefined}
            className={inputClass}
            {...register("name", { required: "Name is required", maxLength: { value: 100, message: "Name is too long" } })}
          />
          <FieldError error={errors.name} />
        </div>

        <div>
          <label htmlFor={`${id}-company`} className={labelClass}>
            Company name
          </label>
          <input
            id={`${id}-company`}
            type="text"
            autoComplete="organization"
            placeholder={popup ? "Smith & Co Ltd" : "Enter Company Name"}
            aria-invalid={errors.company ? "true" : undefined}
            className={inputClass}
            {...register("company", {
              required: "Company name is required",
              maxLength: { value: 150, message: "Company name is too long" },
            })}
          />
          <FieldError error={errors.company} />
        </div>

        <div>
          <label htmlFor={`${id}-turnover`} className={labelClass}>
            Company turnover
          </label>
          <select
            id={`${id}-turnover`}
            defaultValue=""
            aria-invalid={errors.companyTurnover ? "true" : undefined}
            className={`${inputClass} cursor-pointer`}
            {...register("companyTurnover", { required: "Please select a turnover" })}
          >
            <option value="" disabled>
              {popup ? "Select a range" : "Select Company Turnover"}
            </option>
            {TURNOVER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError error={errors.companyTurnover} />
        </div>

        <div>
          <label htmlFor={`${id}-email`} className={labelClass}>
            Email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder={popup ? "you@company.co.uk" : "Enter Email"}
            aria-invalid={errors.email ? "true" : undefined}
            className={inputClass}
            {...register("email", EMAIL_RULES)}
          />
          <FieldError error={errors.email} />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full px-8 py-3 text-base text-white transition hover:opacity-90 ${
            popup ? "mt-1.5 rounded-lg bg-custom-text font-semibold shadow-sm" : "mt-1 rounded-md bg-custom-bg font-medium"
          } ${isSubmitting ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
        >
          {isSubmitting ? "Sending..." : popup ? "Get my quote" : "Submit"}
        </button>
      </form>

      {/* Decorative figure beside the fields on wide screens */}
      {!popup && <img src={personImg.src} alt="" className="hidden w-24 shrink-0 lg:block xl:w-28" />}
    </div>
  );
};

export default QuoteForm;
