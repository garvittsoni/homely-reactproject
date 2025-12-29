import React, { useState, useEffect } from "react";
import homelyLogo from "../assets/logo.svg";
import darkhomelylogo from "../assets/dark-logo.svg"
import { RiMenu2Line } from "react-icons/ri";
import { FaMoon } from "react-icons/fa";
import { PiSunFill } from "react-icons/pi";
import { IoCallOutline } from "react-icons/io5";
import { Link } from "react-router-dom";

const Navbar = () => {

  // Dark mode state + save in localStorage
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark" ? true : false;
  });

  // Apply theme
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  const [menuOpen, setMenuOpen] = useState(false);

  // Scroll effect
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <nav
        className={`
          fixed left-1/2 -translate-x-1/2 flex items-center justify-between px-6 py-4 rounded-full z-50 transition-all duration-500 
          ${isScrolled
            ? "w-[93%] top-4 dark:bg-[#172023] dark:text-white shadow-xl bg-white text-black"
            : "w-[95%] top-2 bg-transparent"
          }
        `}
      >
        {/* LOGO */}
        <Link to="/" className="flex items-center">
          <img src={isDarkMode ? homelyLogo : darkhomelylogo} alt="Homely Logo" className="w-32 md:w-40 h-10" />
        </Link>

        {/* RIGHT PART */}
        <div className="flex items-center gap-6">

          {/* DARK MODE BUTTON */}
          <div
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="cursor-pointer hover:text-gray-500 transition dark:text-white"
          >
            {isDarkMode ? <FaMoon size={20} /> : <PiSunFill size={26} />}
          </div>

          {/* CALL TEXT */}
          <ul className="hidden md:flex items-center gap-3">
            <IoCallOutline size={20} className="dark:text-white" />
            <li className="font-semibold dark:text-white"> +1-212-345-6789</li>
            <span className="h-6 w-[1px] bg-black/40 dark:bg-white/50" />
          </ul>

          {/* MENU BUTTON (fixed theme styling) */}
          <button
            onClick={() => setMenuOpen(true)}
            className={`
              font-semibold flex items-center gap-2 cursor-pointer 
              px-6 py-2 rounded-full transition-all
              border 
              ${isDarkMode ? "bg-white text-black border-white hover:bg-transparent hover:text-white"
                : "bg-black text-white border-black hover:bg-transparent hover:text-black"}
            `}
          >
            <RiMenu2Line size={22} /> Menu
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`fixed top-0 right-0 w-[350px] sm:w-[450px] h-full bg-[#172023] text-white p-6 shadow-lg transition-transform duration-300 z-50 ${menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <button
          onClick={() => setMenuOpen(false)}
          className="text-black text-lg font-bold w-10 h-10 bg-white
            rounded-full flex items-center justify-center shadow-md cursor-pointer"
        >
          ✕
        </button>

        <ul className="space-y-5 text-4xl font-medium mt-10">
          <li><Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-green-800">Home</Link></li>
          <li><Link to="/properties" onClick={() => setMenuOpen(false)} className="hover:text-green-800">Properties</Link></li>
          <li><Link to="/blog" onClick={() => setMenuOpen(false)} className="hover:text-green-800">Blog</Link></li>
          <li><Link to="/contact" onClick={() => setMenuOpen(false)} className="hover:text-green-800">Contact</Link></li>
          <li><Link to="/docs" onClick={() => setMenuOpen(false)} className="hover:text-green-800">Docs</Link></li>
          <li><Link to="/insights" onClick={() => setMenuOpen(false)} className="hover:text-green-800">insights</Link></li>

        </ul>

        <div className="mt-8 flex gap-4">
          <button className="px-7 py-3 text-xl rounded-full border border-green-500 text-green-600 dark:text-green-300 hover:bg-[#08bf8b] hover:text-white transition duration-300">
            <Link to="/signin" onClick={() => setMenuOpen(false)}>Sign in</Link>
          </button>

          <button className="px-7 py-3 text-xl rounded-full border border-green-500 text-green-600 dark:text-green-300 hover:bg-[#08bf8b] hover:text-white transition duration-300">
            <Link to="/signup" onClick={() => setMenuOpen(false)}>Sign up</Link>
          </button>
        </div>

        <div className="flex flex-col gap-2 text-xl text-white/70 mt-32 font-mono ml-5">
          <span>Contact us</span>
          <span className="text-white hover:text-[#08bf8b] transition cursor-pointer">Hello@homely.com</span>
          <span className="text-white hover:text-[#08bf8b] transition cursor-pointer">+1-212-345-6789</span>
        </div>
      </div>

      {/* BACKDROP */}
      {menuOpen && <div onClick={() => setMenuOpen(false)} className="fixed inset-0 bg-black/40 z-40" />}
    </>
  );
};

export default Navbar;
