"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { filterLagosCities, isKnownLagosCity } from "@/lib/locations";

interface CityAutofillProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
}

export function LocationAutocomplete({
  id,
  name,
  value,
  onChange,
  placeholder = "Start typing e.g. Lekki, Ikoyi, Ikeja",
  required
}: CityAutofillProps) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const options = useMemo(() => filterLagosCities(value), [value]);
  const exactMatch = isKnownLagosCity(value);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, [open]);

  const choose = (city: string) => {
    onChange(city);
    setOpen(false);
    setHighlighted(0);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!open) { setOpen(true); return; }
      setHighlighted((i) => Math.min(i + 1, Math.max(options.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlighted((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      if (open && options[highlighted]) {
        event.preventDefault();
        choose(options[highlighted]);
      }
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <input
        id={id}
        name={name}
        type="text"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOpen(true);
          setHighlighted(0);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        autoComplete="off"
        required={required}
      />

      {open && (
        <div
          className="absolute left-0 right-0 top-full z-40 mt-1 max-h-60 overflow-y-auto rounded-xl border border-white/10 bg-ink-950 p-1 shadow-card"
          role="listbox"
        >
          {options.length > 0 ? (
            options.map((city, index) => (
              <button
                key={city}
                type="button"
                role="option"
                aria-selected={index === highlighted}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setHighlighted(index)}
                onClick={() => choose(city)}
                className={clsx(
                  "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm normal-case tracking-normal transition",
                  index === highlighted
                    ? "bg-brand/15 text-white"
                    : "text-slate-300 hover:bg-white/[0.04]"
                )}
              >
                <span>{city}</span>
                {city.toLowerCase() === value.trim().toLowerCase() && (
                  <span className="text-[10px] text-brand-bright">Selected</span>
                )}
              </button>
            ))
          ) : (
            <p className="px-3 py-2 text-xs normal-case tracking-normal text-slate-400">
              No Lagos city matches “{value}”. Pick from the list so we can confirm coverage.
            </p>
          )}
        </div>
      )}

      {value.trim().length > 1 && !exactMatch && (
        <p className="mt-1 text-[11px] font-normal normal-case tracking-normal text-gold-soft">
          Select a city from the suggestions.
        </p>
      )}
    </div>
  );
}
