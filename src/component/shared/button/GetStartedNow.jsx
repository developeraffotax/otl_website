"use client";

import PopupButton from "./PopupButton";
import GetStarted from "../form/GetStarted";

const GetStartedNow = () => {
  return (
    <PopupButton
      label="Get Started Now"
      className="hidden md:inline-block cursor-pointer bg-custom-bg text-white text-center px-8 py-2.5 border-2 rounded-lg border-transparent font-medium hover:opacity-90 transition-all active:scale-95 shadow-sm"
      panelClassName="max-w-xl"
    >
      {(close) => <GetStarted onSuccess={close} />}
    </PopupButton>
  );
};

export default GetStartedNow;
