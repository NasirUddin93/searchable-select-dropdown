import { ChangeEvent, useEffect, useMemo, useRef, useState } from "react";

type Option = {
  id: number;
  name: string;
};

interface SearchableSelectProps {
  label: string;
  placeholder: string;
  options: Option[];
  value: string;
  displayValue: string;
  searchText: string;
  onSearchTextChange: (value: string) => void;
  onSelect: (option: Option) => void;
  onClear?: () => void;
  disabled?: boolean;
}

const SearchableSelect = ({
  label,
  placeholder,
  options,
  value,
  displayValue,
  searchText,
  onSearchTextChange,
  onSelect,
  onClear,
  disabled = false,
}: SearchableSelectProps) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const inputValue = searchText || displayValue || "";

  const filteredOptions = useMemo(
    () =>
      options.filter((option) =>
        option.name
          .toLowerCase()
          .includes(searchText.toLowerCase())
      ),
    [options, searchText]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    onSearchTextChange(event.target.value);
    setOpen(true);
  };

  const handleSelect = (option: Option) => {
    onSelect(option);
    setOpen(false);
  };

  return (
    <div className="relative" ref={containerRef}>
      <label className="block mb-2 font-medium">{label}</label>
      <div className="relative">
        <input
          type="text"
          value={inputValue}
          placeholder={placeholder}
          onChange={handleInputChange}
          onFocus={() => !disabled && setOpen(true)}
          disabled={disabled}
          className={`w-full border p-2 rounded ${
            disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"
          }`}
        />
        {(value || searchText) && onClear ? (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        ) : null}
      </div>

      {open && !disabled && (
        <div className="absolute z-10 mt-1 w-full rounded border bg-white shadow-lg max-h-56 overflow-auto">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelect(option)}
                className="w-full text-left px-3 py-2 hover:bg-gray-100"
              >
                {option.name}
              </button>
            ))
          ) : (
            <div className="px-3 py-2 text-gray-500">
              No results found
            </div>
          )}
        </div>
      )}

      {disabled && (
        <div className="mt-1 text-sm text-gray-500">
          Select the previous field first.
        </div>
      )}
    </div>
  );
};

export default SearchableSelect;
