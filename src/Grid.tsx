import { useState } from "react";

export const Grid = () => {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div className="flex items-center justify-between bg-blue-500 text-white p-10">
        <div className="font-bold">Login</div>
        <div className="flex gap-2 hidden sm:flex">
          <span>Home</span>
          <span>Login</span>
          <span>Contacts</span>
        </div>

        <button
          className="text-xl cursor-pointer font-bold sm:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>
      {open && (
        <div className="flex flex-col items-center gap-2 sm:hidden bg-blue-500 text-white p-10">
          <span>Home</span>
          <span>Login</span>
          <span>Contacts</span>
        </div>
      )}
      <div className="grid sm:grid-cols-2 text-center gap-4 p-6 font-bold sm:text-sm text-xl">
        <div className="bg-slate-500 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature One
        </div>
        <div className="bg-slate-500 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Two
        </div>
        <div className="bg-slate-500 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Three
        </div>
        <div className="bg-slate-500 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Four
        </div>
        <div className="bg-slate-500 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Five
        </div>
        <div className="bg-slate-500 rounded p-4 hover:scale-110 transition-all duration-300">
          Feature Six
        </div>
      </div>
    </div>
  );
};
