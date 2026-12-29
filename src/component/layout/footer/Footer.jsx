import Services from "./components/Services.jsx";
import Company from "./components/Company.jsx";
import ContactUS from "./components/ContactUS.jsx";
import LinkdinIcon from "@/assets/layout/lindin.svg";
import instagram from "@/assets/layout/instagram.svg";
import facebook from "@/assets/layout/facebook.svg";
import whatsapp from "@/assets/layout/whatsapp.svg";
import logoligth from "@/assets/layout/logoligth.svg";

const socials = [
  { icon: LinkdinIcon, alt: "LinkedIn" },
  { icon: instagram, alt: "Instagram" },
  { icon: facebook, alt: "Facebook" },
  { icon: whatsapp, alt: "WhatsApp" },
];

const Footer = () => {
  return (
    // The top spacing is padding on the footer itself. A margin on its first child
    // would collapse through the top edge and show a white strip above the footer.
    <footer className="bg-custom-bg text-white pt-10 md:pt-12 lg:pt-14 pb-6 md:pb-8 px-4 md:px-16 xl:px-44">
      <div className="flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-12 w-full text-gray-400 mb-8 lg:mb-10">
        <div className="flex flex-col gap-6 lg:max-w-sm xl:max-w-md">
          <div>
            <img
              src={logoligth.src}
              width={logoligth.width}
              height={logoligth.height}
              alt="Online Taxation"
              className="mb-3 md:mb-6 2xl:mb-9 h-9 w-auto md:h-10"
            />
            <p className="max-w-120 mt-2 font-light">
              We at Online Taxation Ltd are a reliable UK-based Bookkeeping firm
              that specialises in providing affordable accounting and tax filing
              services online for clients within the UK.
            </p>
          </div>
          <div>
            <p className="font-light">Follow us for more updates:</p>
            <ul className="flex gap-6 mt-3">
              {socials.map((social) => (
                <li key={social.alt}>
                  <img src={social.icon.src} width={24} height={24} alt={social.alt} className="h-6 w-6" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Two columns on phones (Support drops under Business Services), three from sm up */}
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 xl:gap-x-12 w-full lg:w-[55%] xl:w-1/2 text-sm font-medium">
          <li className="row-span-2 sm:row-span-1">
            <span className="text-gray-200">Services</span> <Services />
          </li>
          <li>
            <span className="text-gray-200">Business Services</span>
            <ContactUS />
          </li>
          <li>
            <span className="text-gray-200">Support</span>
            <Company />
          </li>
        </ul>
      </div>
      <hr className="mb-5 border-white/20" />
      <div className="flex flex-col-reverse sm:flex-row sm:justify-between gap-3 text-sm text-gray-300">
        <span>© {new Date().getFullYear()} Online Taxation Ltd. All rights reserved.</span>
        <span className="flex gap-4">
          <span>Terms and Conditions</span>
          <span>Privacy Policy</span>
        </span>
      </div>
    </footer>
  );
};
export default Footer;
