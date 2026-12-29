"use client";

import { useForm } from "react-hook-form";
import formImg from "@/assets/contactUs/formImg.svg";
import Image from "next/image";
import { SERVICE_OPTIONS } from "@/lib/formOptions";
import {
  EMAIL_RULES,
  FieldError,
  Honeypot,
  inputClass,
  submitEnquiry,
} from "@/component/shared/form/formKit";

const Formy = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    const sent = await submitEnquiry("/api/contacttwo", data, setError);
    if (sent) reset();
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col md:flex-row border border-gray-200 rounded-2xl overflow-hidden shadow-lg bg-white">
      <div className="hidden md:block md:w-1/2">
        <Image src={formImg} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-col w-full md:w-1/2 p-5 sm:p-6 md:p-8">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-1 text-custom-bg">Message Us</h2>
        <p className="mb-6 text-gray-600 text-sm">We&apos;ll get back to you within 24 hours.</p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative space-y-4">
          <Honeypot register={register} />

          <div>
            <label htmlFor="contact-fullname" className="sr-only">
              Full name
            </label>
            <input
              id="contact-fullname"
              type="text"
              autoComplete="name"
              placeholder="Full Name *"
              aria-invalid={errors.fullname ? "true" : undefined}
              className={inputClass}
              {...register("fullname", {
                required: "Enter your name",
                maxLength: { value: 100, message: "Name is too long" },
              })}
            />
            <FieldError error={errors.fullname} />
          </div>

          <div>
            <label htmlFor="contact-company" className="sr-only">
              Company name
            </label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              placeholder="Company Name *"
              aria-invalid={errors.companyName ? "true" : undefined}
              className={inputClass}
              {...register("companyName", {
                required: "Enter your company name",
                maxLength: { value: 150, message: "Company name is too long" },
              })}
            />
            <FieldError error={errors.companyName} />
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="Email *"
              aria-invalid={errors.email ? "true" : undefined}
              className={inputClass}
              {...register("email", EMAIL_RULES)}
            />
            <FieldError error={errors.email} />
          </div>

          <div>
            <label htmlFor="contact-service" className="sr-only">
              Service
            </label>
            <select
              id="contact-service"
              defaultValue=""
              aria-invalid={errors.serviceType ? "true" : undefined}
              className={`${inputClass} cursor-pointer`}
              {...register("serviceType", { required: "Select a service" })}
            >
              <option value="" disabled>
                Select Service *
              </option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <FieldError error={errors.serviceType} />
          </div>

          <div>
            <label htmlFor="contact-message" className="sr-only">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="Message *"
              aria-invalid={errors.message ? "true" : undefined}
              className={`${inputClass} resize-none`}
              {...register("message", {
                required: "Message is required",
                maxLength: { value: 5000, message: "Keep your message under 5,000 characters" },
              })}
            />
            <FieldError error={errors.message} />
          </div>

          <div className="flex justify-center pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full sm:w-auto bg-custom-bg text-white px-12 py-3 rounded-md hover:opacity-90 transition duration-300 text-base md:text-sm font-medium ${
                isSubmitting ? "cursor-not-allowed opacity-60" : "cursor-pointer"
              }`}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default Formy;
