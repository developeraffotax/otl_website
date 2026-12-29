// Contact page form (contact/postHero/form/Form.jsx).
import { handleEnquiry } from "@/lib/mail/handleEnquiry";

export const POST = (request) => handleEnquiry(request, "contact");
