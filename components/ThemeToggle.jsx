"use client"
import { useEffect, useState } from "react"
import {IoIosSunny} from "react-icons/io";
import {FaRegMoon} from "react-icons/fa";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const isDark = localStorage.getItem("theme") !== "light"
    setDarkMode(isDark)
    document.documentElement.classList.toggle("dark", isDark)
  }, [])

  const toggleTheme = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    document.documentElement.classList.toggle("dark", newMode)
    localStorage.setItem("theme", newMode ? "dark" : "light")
  }

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 text-white dark:text-[#fff] transition"
    >
      {darkMode ? <IoIosSunny />: <FaRegMoon /> }
    </button>
  )
}