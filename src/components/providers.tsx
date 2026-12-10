"use client";
import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import type { PropsWithChildren } from "react";

export default function Providers({ children }: PropsWithChildren) {
  return (
    <ThemeProvider defaultTheme="system" enableSystem disableTransitionOnChange>
      {/* "user" turns transform/layout animations off for prefers-reduced-motion */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
