import { useState, useCallback } from "react";
import { useDebouncedCallback } from "use-debounce";
import axios from "axios";

// ============================================
// TYPES
// ============================================

export interface SmartyStreetsSuggestion {
  street_line: string;
  secondary?: string;
  city: string;
  state: string;
  zipcode: string;
  entries: number;
}

export interface AddressOption {
  value: string;
  label: string;
  streetAddress: string;
  city: string;
  state: string;
  zipcode: string;
  hasMore: boolean;
  entries: number;
  selectionText: string;
}

interface SmartyStreetsResponse {
  suggestions: SmartyStreetsSuggestion[];
}

interface UseSmartyAutocompleteOptions {
  debounceMs?: number;
  minChars?: number;
}

interface UseSmartyAutocompleteReturn {
  options: AddressOption[];
  isLoading: boolean;
  error: string | null;
  search: (query: string) => void;
  selectOption: (option: AddressOption) => Promise<AddressOption | null>;
  clearOptions: () => void;
}

// ============================================
// CONSTANTS
// ============================================

const API_ENDPOINT = "https://us-autocomplete-pro.api.smarty.com/lookup";

// ============================================
// HELPER FUNCTIONS
// ============================================

function formatSuggestion(suggestion: SmartyStreetsSuggestion): AddressOption {
  const hasMore = suggestion.entries > 1;
  const secondary = suggestion.secondary || "";

  // Build the street address
  const streetAddress = secondary
    ? `${suggestion.street_line} ${secondary}`
    : suggestion.street_line;

  // Build the display label
  let label = `${suggestion.street_line}`;
  if (secondary) {
    label += ` ${secondary}`;
  }
  label += `, ${suggestion.city}, ${suggestion.state} ${suggestion.zipcode}`;

  // Add entry count indicator for addresses with multiple units
  if (hasMore) {
    label += ` (+${suggestion.entries} addresses)`;
  }

  // Build the selection text for hierarchical navigation
  const selectionText = `${suggestion.street_line} ${secondary} (${suggestion.entries}) ${suggestion.city} ${suggestion.state} ${suggestion.zipcode}`;

  return {
    value: `${streetAddress}, ${suggestion.city}, ${suggestion.state} ${suggestion.zipcode}`,
    label,
    streetAddress,
    city: suggestion.city,
    state: suggestion.state,
    zipcode: suggestion.zipcode,
    hasMore,
    entries: suggestion.entries,
    selectionText,
  };
}

// ============================================
// HOOK
// ============================================

export function useSmartyAutocomplete(
  options: UseSmartyAutocompleteOptions = {}
): UseSmartyAutocompleteReturn {
  const { debounceMs = 200, minChars = 2 } = options;

  const [addressOptions, setAddressOptions] = useState<AddressOption[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSuggestions = useCallback(
    async (query: string, selected?: string) => {
      const apiKey = process.env.NEXT_PUBLIC_SMARTY_API_KEY;

      if (!apiKey) {
        setError("Smarty Streets API key is not configured");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);

        const params: Record<string, string> = {
          key: apiKey,
          search: query,
          source: "all",
        };

        if (selected) {
          params.selected = selected;
        }

        const response = await axios.get<SmartyStreetsResponse>(API_ENDPOINT, {
          params,
        });

        const suggestions = response.data.suggestions || [];
        const formattedOptions = suggestions.map(formatSuggestion);
        setAddressOptions(formattedOptions);
      } catch (err) {
        if (axios.isAxiosError(err)) {
          if (err.response?.status === 401) {
            setError("Invalid API key");
          } else if (err.response?.status === 429) {
            setError("Too many requests. Please wait a moment.");
          } else {
            setError("Failed to fetch address suggestions");
          }
        } else {
          setError("An unexpected error occurred");
        }
        setAddressOptions([]);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const debouncedFetch = useDebouncedCallback((query: string) => {
    fetchSuggestions(query);
  }, debounceMs);

  const search = useCallback(
    (query: string) => {
      if (query.length < minChars) {
        setAddressOptions([]);
        return;
      }
      debouncedFetch(query);
    },
    [minChars, debouncedFetch]
  );

  const selectOption = useCallback(
    async (option: AddressOption): Promise<AddressOption | null> => {
      if (option.hasMore) {
        // Fetch more specific addresses
        await fetchSuggestions(option.streetAddress, option.selectionText);
        return null; // Indicates we need user to select again
      }
      // Clear options after final selection
      setAddressOptions([]);
      return option;
    },
    [fetchSuggestions]
  );

  const clearOptions = useCallback(() => {
    setAddressOptions([]);
    setError(null);
  }, []);

  return {
    options: addressOptions,
    isLoading,
    error,
    search,
    selectOption,
    clearOptions,
  };
}
