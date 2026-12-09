import { MoonIcon, SunIcon } from "lucide-react";

/**
 * Shows the icon for the theme the user can switch to.
 * Swapped purely with CSS so the server render matches the client (no flash).
 */
export default function ThemeIcon({ className = "" }: { className?: string }) {
  return (
    <>
      <MoonIcon className={`${className} dark:hidden`} aria-hidden />
      <SunIcon className={`${className} hidden dark:block`} aria-hidden />
    </>
  );
}
