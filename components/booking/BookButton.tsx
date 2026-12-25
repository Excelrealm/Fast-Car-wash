"use client";

import type { ReactNode } from "react";
import { useBooking, type BookingPrefill } from "./BookingProvider";

export function BookButton({ children, className, prefill }: { children: ReactNode; className?: string; prefill?: BookingPrefill; }) {
  const { open } = useBooking();
  return <button type="button" className={className} onClick={() => open(prefill)}>{children}</button>;
}
