import type { ComponentPropsWithoutRef } from "react";

export function Button({ className = "", ...props }: ComponentPropsWithoutRef<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={
        "rounded-md bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:bg-sky-800 " +
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 " +
        "disabled:opacity-50 " + className
      }
    />
  );
}
