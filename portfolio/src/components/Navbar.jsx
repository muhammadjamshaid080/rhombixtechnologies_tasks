import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/40 border-b border-white/10 text-white">
      
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide cursor-pointer">
          Muhammad <span className="text-blue-400">Jamshaid</span>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#home" className="hover:text-blue-400 transition">Home</a>
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
          <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
        </div>

        {/* Hire Me Button */}
        <a
          href="#contact"
          className="hidden md:inline-block px-5 py-2 rounded-xl bg-blue-500 hover:bg-blue-600 transition text-sm font-semibold shadow-md"
        >
          Hire Me
        </a>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          {open ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col gap-4 px-6 pb-6 bg-black/70 border-t border-white/10">
          
          <a href="#home" onClick={() => setOpen(false)} className="hover:text-blue-400">
            Home
          </a>

          <a href="#about" onClick={() => setOpen(false)} className="hover:text-blue-400">
            About
          </a>

          <a href="#projects" onClick={() => setOpen(false)} className="hover:text-blue-400">
            Projects
          </a>

          <a href="#contact" onClick={() => setOpen(false)} className="hover:text-blue-400">
            Contact
          </a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-2 px-4 py-2 bg-blue-500 rounded-xl text-center font-semibold"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;