"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { AddonId, PackageId, VehicleSize } from "@/lib/pricing";

export interface BookingPrefill {
  packageId?: PackageId;
  vehicleSize?: VehicleSize;
  addonIds?: AddonId[];
}

interface BookingContextValue {
  isOpen: boolean;
  prefill: BookingPrefill;
  open: (prefill?: BookingPrefill) => void;
  close: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});
  const open = useCallback((next?: BookingPrefill) => { setPrefill(next ?? {}); setIsOpen(true); }, []);
  const close = useCallback(() => setIsOpen(false), []);
  const value = useMemo(() => ({ isOpen, prefill, open, close }), [isOpen, prefill, open, close]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
}
