import { FC, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface LabelProps {
  htmlFor?: string;
  children: ReactNode;
  className?: string;
  require?: boolean;
}

const Label: FC<LabelProps> = ({ htmlFor, children, className, require = false }) => {
  return (
    <label
      htmlFor={htmlFor}
      className={twMerge(
        // Default classes that apply by default
        "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400",

        // User-defined className that can override the default margin
        className
      )}
    >
      {children} {require && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
};

export default Label;
