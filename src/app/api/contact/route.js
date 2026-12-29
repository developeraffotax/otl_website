// Quick Quote form (shared/form/QuoteForm.jsx).
import { handleEnquiry } from "@/lib/mail/handleEnquiry";

export const POST = (request) => handleEnquiry(request, "quote");
