// Get Started form (shared/form/GetStarted.jsx).
import { handleEnquiry } from "@/lib/mail/handleEnquiry";

export const POST = (request) => handleEnquiry(request, "getStarted");
