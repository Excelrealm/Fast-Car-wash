"use client";

import type { ReactNode } from "react";
import { BookingProvider } from "./booking/BookingProvider";
import { BookingModal } from "./booking/BookingModal";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <BookingProvider>
      {children}
      <BookingModal />
    </BookingProvider>
  );
}
