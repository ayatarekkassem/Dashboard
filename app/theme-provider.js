'use client';
import * as React from "react";
import { ThemeProvider } from "next-themes";

export default function NextThemeProvider({ children }) {
    return <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      {children}
      </ThemeProvider>
  }