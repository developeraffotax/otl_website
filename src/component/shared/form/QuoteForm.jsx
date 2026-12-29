"use client";
import { useId } from "react";
import { useForm } from "react-hook-form";
import personImg from "@/assets/home/hero/personImg.svg";
import { TURNOVER_OPTIONS } from "@/lib/formOptions";
import { EMAIL_RULES, FieldError, Honeypot, inputClass, submitEnquiry } from "./formKit";

// Renders the fields only. The caller supplies the card around it (the home
// hero and the "Get a Quote" popup both do), so there is a single border.
const QuoteForm = ({ onSuccess }) => {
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
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative flex min-w-0 flex-1 flex-col gap-4">
        <Honeypot register={register} />

        <div>
          <label htmlFor={`${id}-name`} className="sr-only">
            Full name
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="name"
            placeholder="Enter Full Name"
            aria-invalid={errors.name ? "true" : undefined}
            className={inputClass}
            {...register("name", { required: "Name is required", maxLength: { value: 100, message: "Name is too long" } })}
          />
          <FieldError error={errors.name} />
        </div>

        <div>
          <label htmlFor={`${id}-company`} className="sr-only">
            Company name
          </label>
          <input
            id={`${id}-company`}
            type="text"
            autoComplete="organization"
            placeholder="Enter Company Name"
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
          <label htmlFor={`${id}-turnover`} className="sr-only">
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
              Select Company Turnover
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
          <label htmlFor={`${id}-email`} className="sr-only">
            Email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Enter Email"
            aria-invalid={errors.email ? "true" : undefined}
            className={inputClass}
            {...register("email", EMAIL_RULES)}
          />
          <FieldError error={errors.email} />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`mt-1 w-full rounded-md bg-custom-bg px-8 py-3 text-base font-medium text-white transition hover:opacity-90 ${
            isSubmitting ? "cursor-not-allowed opacity-60" : "cursor-pointer"
          }`}
        >
          {isSubmitting ? "Sending..." : "Submit"}
        </button>
      </form>

      {/* Decorative figure beside the fields on wide screens */}
      <img src={personImg.src} alt="" className="hidden w-24 shrink-0 lg:block xl:w-28" />
    </div>
  );
};

export default QuoteForm;
