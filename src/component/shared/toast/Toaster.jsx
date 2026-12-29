"use client";

import { ToastContainer } from "react-toastify";

// Mounted once in app/layout.js so `toast()` calls anywhere have somewhere to show.
const Toaster = () => (
  <ToastContainer position="top-right" autoClose={6000} newestOnTop closeOnClick pauseOnHover theme="light" />
);

export default Toaster;
