import React from "react";
import { RegistrationProvider } from "./context/RegistrationContext";

export const metadata = {
  title: "Registration",
};

export default function RegistrationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RegistrationProvider>{children}</RegistrationProvider>;
}
