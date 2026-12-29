"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@/assets/layout/logo.svg";
import Email from "@/component/shared/button/Email";
import closeMenu from "@/assets/layout/CrossIcon.png";
import HamburgerMenu from "@/assets/layout/MenuBurger.png";
import ContactUsBtn from "@/component/shared/button/ContactUsBtn";
import Pop from "./subComp/Pop";
import { useState } from "react";
import Data from "@/component/tempData/servicePgData";

const links = [
  { href: "/", label: "Home" },
  { href: "/Pricing", label: "Pricing" },
  { href: "/Service", label: "Services" },
  { href: "/AboutUs", label: "About" },
  { href: "/Contact", label: "Contact" },
];

const Logo = ({ className }) => (
  <img
    src={logo.src}
    width={logo.width}
    height={logo.height}
    alt="Online Taxation"
    className={className}
  />
);

const Navbar = () => {
  const pathname = usePathname();
  // The menu is open only for the page it was opened on, so following a link closes it.
  const [menuOpenOn, setMenuOpenOn] = useState(null);
  const menuOpen = menuOpenOn === pathname;

  const toggleMenu = () => setMenuOpenOn(menuOpen ? null : pathname);
  const closeMenuPanel = () => setMenuOpenOn(null);

  // The services dropdown opens on hover through CSS. Following one of its links hides it
  // until the pointer leaves, otherwise it would stay open on top of the page just opened.
  const [servicesMenuHidden, setServicesMenuHidden] = useState(false);
  const hideServicesMenu = (event) => {
    event.currentTarget.blur();
    setServicesMenuHidden(true);
  };
  const showServicesMenu = () => setServicesMenuHidden(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const desktopLinkClass = (href) =>
    `px-2 py-1.5 text-[15px] text-center border-b-2 transition-colors ${
      isActive(href)
        ? "text-custom-text font-medium border-custom-text"
        : "text-gray-600 border-transparent hover:text-custom-bg"
    }`;

  const mobileLinkClass = (href) =>
    `block rounded-lg px-3 py-3 text-base transition-colors ${
      isActive(href)
        ? "bg-blue-50 text-custom-text font-medium"
        : "text-gray-600 active:bg-gray-100"
    }`;

  return (
    <>
      {/* Desktop Navbar */}
      <div className="w-full px-4 md:px-16 xl:px-44 py-3 z-50 bg-linear-to-r from-blue-50 via-blue-50 to-white items-center justify-between hidden lg:flex sticky top-0 border-b border-b-gray-200">
        <div className="flex-1">
          <Link href="/" className="navbar-logo cursor-pointer inline-block">
            <Logo className="h-8 w-auto xl:h-9" />
          </Link>
        </div>

        <nav aria-label="Main" className="navbar-link flex items-center gap-3 xl:gap-8">
          {links.map((link) =>
            link.href === "/Service" ? (
              <div
                key={link.href}
                className="group relative"
                onMouseEnter={showServicesMenu}
                onMouseLeave={showServicesMenu}
              >
                {/* 1. The Trigger Link */}
                <Link
                  href={link.href}
                  onClick={hideServicesMenu}
                  className={`inline-block ${desktopLinkClass(link.href)}`}
                >
                  {link.label}
                </Link>

                {/* 2. The Positioned Container */}
                {/* The top padding bridges the gap to the link, so the pointer can cross it.
                    The width and max height keep the panel inside a laptop screen. */}
                <div
                  className={`absolute top-full left-1/2 -translate-x-1/2 z-50 w-[min(52rem,calc(100vw-2rem))] pt-5.5 ${
                    servicesMenuHidden ? "hidden" : "hidden group-hover:block group-focus-within:block"
                  }`}
                >
                  <div className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-xl">
                    <Pop data={Data} onNavigate={hideServicesMenu} />
                  </div>
                </div>
              </div>
            ) : (
              <Link key={link.href} href={link.href} className={desktopLinkClass(link.href)}>
                {link.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex-1 flex justify-end items-center gap-2">
          <Email />
          <ContactUsBtn className="cursor-pointer whitespace-nowrap bg-custom-bg hover:opacity-90 border border-custom-bg text-white px-5 xl:px-7 py-2 rounded-lg font-medium transition-all duration-200 shadow-sm active:scale-95" />
        </div>
      </div>

      {/* Mobile & Tablet Navbar */}
      <div className="sticky top-0 z-50 w-full lg:hidden">
        <div className="w-full px-4 md:px-8 py-1.5 bg-linear-to-r from-blue-50 via-blue-50 to-white items-center justify-between flex border-b border-b-gray-200">
          <Link href="/" className="navbar-logo cursor-pointer" onClick={closeMenuPanel}>
            <Logo className="h-7 w-auto sm:h-8" />
          </Link>
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-lg active:bg-blue-100"
          >
            <img
              src={menuOpen ? closeMenu.src : HamburgerMenu.src}
              width={24}
              height={24}
              alt=""
              className="w-6 h-6 block"
            />
          </button>
        </div>

        {/* Mobile & Tablet Menu Dropdown */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="absolute inset-x-0 top-full z-40 flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto bg-white px-4 md:px-8 py-3 shadow-lg"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={mobileLinkClass(link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={closeMenuPanel}
              >
                {link.label}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-3 border-t border-gray-200 pt-4 mt-2 pb-1">
              <Email className="flex items-center justify-center rounded-lg border border-custom-bg px-4 py-2.5 font-medium text-custom-bg" />
              <ContactUsBtn className="cursor-pointer whitespace-nowrap rounded-lg bg-custom-bg px-4 py-2.5 font-medium text-white shadow-md active:scale-95" />
            </div>
          </nav>
        )}
      </div>
    </>
  );
};

export default Navbar;
