"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import clsx from "clsx";
import { searchLocations } from "@/lib/locations";

interface LocationAutocompleteProps {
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
}: LocationAutocompleteProps) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const options = useMemo(() => searchLocations(value), [value]);
  const hasQuery = value.trim().length > 0;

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

  const choose = (next: string) => {
    onChange(next);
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
        choose(options[highlighted].name);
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
          className="absolute left-0 right-0 top-full z-30 mt-1 max-h-56 overflow-y-auto rounded-xl border border-white/10 bg-ink-950 p-1 shadow-card"
          role="listbox"
        >
          {options.length > 0 ? (
            options.map((option, index) => (
              <button
                key={option.name}
                type="button"
                role="option"
                aria-selected={index === highlighted}
                onMouseDown={(e) => e.preventDefault()}
                onMouseEnter={() => setHighlighted(index)}
                onClick={() => choose(option.name)}
                className={clsx(
                  "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm normal-case tracking-normal transition",
                  index === highlighted ? "bg-brand/15 text-white" : "text-slate-300 hover:bg-white/[0.04]"
                )}
              >
                <span>{option.name}</span>
                <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-500">
                  {option.zone}
                </span>
              </button>
            ))
          ) : (
            <p className="px-3 py-2 text-xs normal-case tracking-normal text-slate-400">
              {hasQuery
                ? "No exact match — you can still continue with your typed estate."
                : "Start typing an area name."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
