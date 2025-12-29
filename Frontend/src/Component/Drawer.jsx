import { FiX } from "react-icons/fi";
import { Link } from "react-router-dom";
import { DrawerContent } from "../Component/constants/Index";

export default function Drawer({ open, setOpen }) {
  return (
    <>
      {/* Background overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`${open ? "block" : "hidden"} fixed inset-0 bg-black/50 z-40`}
      />

      {/* Drawer Box */}
      <div
        className={`
          fixed top-0 right-0 h-full md:w-[40%] w-full
          bg-[#0b1b1f] text-white px-6 py-8 z-50
          transition-transform duration-500 ease-in-out
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Close icon */}
        <button
          onClick={() => setOpen(false)}
          className="text-3xl mb-8"
        >
          <FiX />
        </button>

        {/* Menu List (mapping) */}
        <ul className="space-y-6 text-3xl sm:text-4xl font-bricolage">
          {DrawerContent.menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                onClick={() => setOpen(false)}
                className="block text-gray-400 hover:text-green-400 transition-colors"
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex gap-4">
          <button className="px-7 py-3 text-xl rounded-full border hover:border-spacing-10 border-homely bg-homely text-whitehover:text-homely hover:bg-transparent transition-all">
            <Link
                to={DrawerContent.buttons.signIn}
                onClick={() => setOpen(false)}
                className="block transition-colors"
            >
              Sign In
            </Link>
          </button>

          <button className="px-7 py-3 text-xl rounded-full border hover:border-spacing-10 border-homely bg-transprant text-green-300 hover:bg-homely hover:text-white transition-all">
            <Link
                to={DrawerContent.buttons.signUp}
                onClick={() => setOpen(false)}
                className="block transition-colors"
            >
              Sign Up
            </Link>
          </button>
        </div>

        <div className="mt-12 text-gray-400 text-lg font-bricolage space-y-2">
          <p>{DrawerContent.contactInfo.email}</p>
          <p>{DrawerContent.contactInfo.phone}</p>
        </div>

      </div>
    </>
  );
}