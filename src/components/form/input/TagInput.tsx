import { useState } from "react";
import { X } from "lucide-react";

interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  success?: boolean;
  error?: boolean;
  hint?: string;
}

const TagInput = ({
  value,
  onChange,
  placeholder = "Add a tag",
  disabled = false,
  success = false,
  error = false,
  hint,
}: TagInputProps) => {
  const [inputValue, setInputValue] = useState("");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === "Enter" || e.key === ",") && inputValue.trim()) {
      e.preventDefault();
      const trimmed = inputValue.trim();
      if (!value.includes(trimmed)) {
        onChange([...value, trimmed]);
      }
      setInputValue("");
    }
  };

  const removeTag = (tag: string) => {
    onChange(value.filter((t) => t !== tag));
  };

  let wrapperClasses =
    "h-auto min-h-[44px] w-full flex flex-wrap items-center gap-2 px-4 py-2.5 rounded-lg appearance-none text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-none focus:ring-3";

  if (disabled) {
    wrapperClasses +=
      " text-gray-500 border border-gray-300 bg-gray-100 opacity-40 cursor-not-allowed dark:bg-gray-800 dark:border-gray-700";
  } else if (error) {
    wrapperClasses +=
      " border border-error-500 focus:border-error-300 focus:ring-error-500/20 dark:border-error-500 dark:text-error-400 dark:focus:border-error-800";
  } else if (success) {
    wrapperClasses +=
      " border border-success-500 focus:border-success-300 focus:ring-success-500/20 dark:border-success-500 dark:text-success-400 dark:focus:border-success-800";
  } else {
    wrapperClasses +=
      " border border-gray-300 bg-transparent text-gray-800 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:text-white/90 dark:focus:border-brand-800";
  }

  return (
    <div>
      <div className={wrapperClasses}>
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center px-2 py-1 text-sm rounded bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300"
          >
            {tag}
            {!disabled && (
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="ml-1 text-brand-500 hover:text-brand-800 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </span>
        ))}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 min-w-[80px] border-none outline-none bg-transparent text-sm text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/40"
        />
      </div>
      {hint && (
        <p
          className={`mt-1.5 text-xs ${
            error
              ? "text-error-500"
              : success
              ? "text-success-500"
              : "text-gray-500 dark:text-gray-400"
          }`}
        >
          {hint}
        </p>
      )}
    </div>
  );
};

export default TagInput;
