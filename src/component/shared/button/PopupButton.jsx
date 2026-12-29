"use client";

import { useSyncExternalStore } from "react";
import Popup from "reactjs-popup";

const overlayStyle = {
  background: "rgba(0, 0, 0, 0.55)",
  backdropFilter: "blur(4px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "16px",
};

// False while the server renders and during hydration, true afterwards.
const subscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

const defaultCloseClass = "text-gray-400 hover:bg-gray-100 hover:text-gray-600";

/**
 * A button that opens a modal. `children` is a function that receives `close`.
 * `closeClassName` recolours the close button for a panel with a dark top.
 * reactjs-popup cannot be rendered on the server without a hydration mismatch,
 * so a plain button is rendered until the page has hydrated.
 */
const PopupButton = ({ label, className, panelClassName = "", closeClassName = defaultCloseClass, children }) => {
  const isClient = useIsClient();

  const trigger = (
    <button type="button" className={className}>
      {label}
    </button>
  );

  if (!isClient) return trigger;

  return (
    <Popup trigger={trigger} modal lockScroll overlayStyle={overlayStyle}>
      {(close) => (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className={`relative w-[calc(100vw-2rem)] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl shadow-2xl ${panelClassName}`}
        >
          <button
            type="button"
            onClick={close}
            className={`absolute top-3 right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors ${closeClassName}`}
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          {children(close)}
        </div>
      )}
    </Popup>
  );
};

export default PopupButton;
