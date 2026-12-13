'use client';
import { useState } from "react";
import Sidebar from "./sidebar";
import Header from "./header";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen text-gray-200 w-[100%] bg-[var(--bg)] text-[var(--text)]">

      <Sidebar open={open} setOpen={setOpen} />

      <div className="flex-1">
        <Header setOpen={setOpen} />

        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}