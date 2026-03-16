import { useState } from "react";

export const DarkMode = () => {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  return (
    <div className={`${theme} bg-gray-400 dark:bg-white min-h-screen`}>
      <div className="flex items-center justify-between bg-gray-900 dark:bg-blue-500 text-white p-10">
        <div className="font-bold">Login</div>
        <div className="flex gap-2 hidden sm:flex bg-gray-900 dark:bg-blue-500">
          <span>Home</span>
          <span>Login</span>
          <span>Contacts</span>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "☀️" : "🌙"}
          </button>
        </div>

        <button
          className="text-xl cursor-pointer font-bold sm:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>
      {open && (
        <div className="flex flex-col bg-gray-900 dark:bg-blue-500 items-center gap-2 sm:hidden bg-blue-500 text-white p-10">
          <span>Home</span>
          <span>Login</span>
          <span>Contacts</span>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? "☀️" : "🌙"}
          </button>
        </div>
      )}
      <div className="grid bg-gray-400 dark:bg-white sm:grid-cols-2 text-center gap-4 p-6 font-bold sm:text-sm text-xl text-black dark:text-white">
        <div className="dark:bg-slate-500 bg-slate-300 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature One
        </div>
        <div className="dark:bg-slate-500 bg-slate-300 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Two
        </div>
        <div className="dark:bg-slate-500 bg-slate-300 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Three
        </div>
        <div className="dark:bg-slate-500 bg-slate-300 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Four
        </div>
        <div className="dark:bg-slate-500 bg-slate-300 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Five
        </div>
        <div className="dark:bg-slate-500 bg-slate-300 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Six
        </div>
      </div>
    </div>
  );
};
