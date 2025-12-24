"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Loader2Icon, MapPinIcon, ChevronRightIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  useSmartyAutocomplete,
  type AddressOption,
} from "@/hooks/useSmartyAutocomplete";
import type { AddressValue } from "@/lib/validations/address-schema";

// ============================================
// TYPES
// ============================================

interface AddressAutocompleteProps {
  value?: AddressValue;
  onChange: (value: AddressValue) => void;
  placeholder?: string;
  error?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  className?: string;
}

// ============================================
// COMPONENT
// ============================================

export function AddressAutocomplete({
  value,
  onChange,
  placeholder = "Start typing your address...",
  error,
  errorMessage,
  disabled,
  className,
}: AddressAutocompleteProps) {
  const [inputValue, setInputValue] = useState(value?.formatted || "");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const { options, isLoading, error: apiError, search, selectOption, clearOptions } =
    useSmartyAutocomplete();

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    setHighlightedIndex(-1);

    if (newValue.length >= 2) {
      search(newValue);
      setIsOpen(true);
    } else {
      clearOptions();
      setIsOpen(false);
    }

    // Clear the address value if user is typing
    if (value?.formatted && newValue !== value.formatted) {
      onChange({
        streetAddress: "",
        city: "",
        state: "",
        zipcode: "",
        formatted: "",
      });
    }
  };

  // Handle option selection
  const handleSelectOption = useCallback(
    async (option: AddressOption) => {
      const result = await selectOption(option);

      if (result) {
        // Final selection - update the form value
        const addressValue: AddressValue = {
          streetAddress: result.streetAddress,
          city: result.city,
          state: result.state,
          zipcode: result.zipcode,
          formatted: result.value,
        };
        setInputValue(result.value);
        onChange(addressValue);
        setIsOpen(false);
        setHighlightedIndex(-1);
      } else {
        // More options to select - update input and keep dropdown open
        setInputValue(option.streetAddress);
        setHighlightedIndex(-1);
      }
    },
    [selectOption, onChange]
  );

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || options.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) =>
          prev < options.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < options.length) {
          handleSelectOption(options[highlightedIndex]);
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        setHighlightedIndex(-1);
        break;
    }
  };

  // Scroll highlighted option into view
  useEffect(() => {
    if (highlightedIndex >= 0 && listRef.current) {
      const highlightedElement = listRef.current.children[
        highlightedIndex
      ] as HTMLElement;
      if (highlightedElement) {
        highlightedElement.scrollIntoView({ block: "nearest" });
      }
    }
  }, [highlightedIndex]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sync input value with external value changes
  useEffect(() => {
    if (value?.formatted && value.formatted !== inputValue) {
      setInputValue(value.formatted);
    }
  }, [value?.formatted]);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      {/* Input Field */}
      <div className="relative">
        <MapPinIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (options.length > 0) setIsOpen(true);
          }}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            "pl-9 pr-9 h-12 text-base",
            error && "border-destructive focus-visible:ring-destructive"
          )}
          autoComplete="off"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-autocomplete="list"
          aria-controls="address-listbox"
          aria-describedby={errorMessage ? "address-error" : undefined}
        />
        {isLoading && (
          <Loader2Icon className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground animate-spin" />
        )}
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && (options.length > 0 || apiError) && (
        <ul
          ref={listRef}
          id="address-listbox"
          role="listbox"
          className="absolute z-50 w-full mt-1 bg-popover border border-border rounded-md shadow-lg max-h-60 overflow-auto"
        >
          {apiError ? (
            <li className="px-3 py-2 text-sm text-destructive">{apiError}</li>
          ) : (
            options.map((option, index) => (
              <li
                key={`${option.value}-${index}`}
                role="option"
                aria-selected={highlightedIndex === index}
                className={cn(
                  "flex items-center justify-between px-3 py-2 text-sm cursor-pointer transition-colors",
                  highlightedIndex === index
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-accent/50",
                  option.hasMore && "font-medium"
                )}
                onClick={() => handleSelectOption(option)}
                onMouseEnter={() => setHighlightedIndex(index)}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <MapPinIcon className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span className="truncate">
                    {option.streetAddress}, {option.city}, {option.state}{" "}
                    {option.zipcode}
                  </span>
                </div>
                {option.hasMore && (
                  <div className="flex items-center gap-1 text-xs text-primary shrink-0 ml-2">
                    <span>+{option.entries}</span>
                    <ChevronRightIcon className="h-3 w-3" />
                  </div>
                )}
              </li>
            ))
          )}
        </ul>
      )}

      {/* Error Message */}
      {errorMessage && (
        <p id="address-error" className="mt-1.5 text-sm text-destructive">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
