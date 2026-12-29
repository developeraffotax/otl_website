"use client";
import { useForm } from "react-hook-form";
import group from "@/assets/home/testimonial/Group.svg";
import Image from "next/image";
import { EMAIL_RULES, FieldError, Honeypot, inputClass, submitEnquiry } from "./formKit";

const GetStarted = ({ onSuccess }) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
    reset,
  } = useForm();

  const onSubmit = async (data) => {
    const sent = await submitEnquiry("/api/getstarted", data, setError);
    if (!sent) return;
    reset();
    onSuccess?.();
  };

  return (
    <div className="bg-custom-bg text-white rounded-2xl shadow-xl p-6 md:p-8 relative z-10 flex flex-col items-center gap-4">
      <Image src={group} alt="" className="h-20 w-auto md:h-24" />
      <h2 className="text-2xl md:text-3xl font-semibold">Get Started</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative flex flex-col gap-4 w-full">
        <Honeypot register={register} />

        <div className="flex flex-col gap-2">
          <label htmlFor="get-started-email">Email</label>
          <input
            id="get-started-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="Enter your Email"
            aria-invalid={errors.email ? "true" : undefined}
            className={`${inputClass} border-transparent`}
            {...register("email", EMAIL_RULES)}
          />
          <FieldError error={errors.email} />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="get-started-message">Message</label>
          <textarea
            id="get-started-message"
            rows={3}
            placeholder="How can we help?"
            aria-invalid={errors.message ? "true" : undefined}
            className={`${inputClass} border-transparent resize-none`}
            {...register("message", {
              required: "Message is required",
              maxLength: { value: 2000, message: "Keep your message under 2,000 characters" },
            })}
          />
          <FieldError error={errors.message} />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full rounded-lg bg-custom-text px-8 py-3 text-lg font-medium text-white transition hover:opacity-90 ${
            isSubmitting ? "cursor-not-allowed opacity-60" : "cursor-pointer"
          }`}
        >
          {isSubmitting ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
};

export default GetStarted;
