import { useState } from "react";
import Footer from "./subComp/Footer";
import Image from "next/image";
import Link from "next/link";

const logoOf = (item) => item.logo?.src || item.logo;

// The dropdown under "Services" in the desktop navbar. It has to fit a laptop screen
// below the header, so each service is one row and only the highlighted one is described.
// Pointing at (or tabbing to) a row previews it, clicking it opens the service page.
// `onNavigate` is called when a link is followed, so the navbar can close the dropdown.
const Pop = ({ data, onNavigate }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = data[selectedIndex];

  return (
    <div className="text-start">
      <div className="grid grid-cols-2">
        <ul className="p-2.5">
          {data.map((item, index) => {
            const active = index === selectedIndex;
            return (
              <li key={item.slug}>
                <Link
                  href={`/Services/${item.slug}`}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onFocus={() => setSelectedIndex(index)}
                  onClick={onNavigate}
                  className={`flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-[15px] font-medium leading-snug transition-colors ${
                    active ? "bg-blue-100/70 text-custom-bg" : "text-gray-700"
                  }`}
                >
                  <Image src={logoOf(item)} alt="" width={32} height={32} className="h-8 w-8 shrink-0" />
                  <span className="min-w-0 flex-1">{item.title}</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 transition-opacity ${active ? "opacity-70" : "opacity-0"}`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M7.21 14.77a.75.75 0 0 1 .02-1.06L11.17 10 7.23 6.29a.75.75 0 1 1 1.04-1.08l4.5 4.25a.75.75 0 0 1 0 1.08l-4.5 4.25a.75.75 0 0 1-1.06-.02Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col items-start border-l border-gray-200 bg-blue-50/70 p-6">
          <Image src={logoOf(current)} alt="" width={48} height={48} className="h-12 w-12" />
          {/* Not an h1: this menu is on every page, and each page has its own h1 */}
          <p className="mt-3 text-lg font-bold tracking-tight text-custom-bg">{current.title}</p>
          <p className="mt-2 line-clamp-6 text-sm leading-6 text-gray-600">{current.paragraph1}</p>
          <Link
            href={`/Services/${current.slug}`}
            onClick={onNavigate}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-custom-bg px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-90 active:scale-95"
          >
            Learn more
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default Pop;
