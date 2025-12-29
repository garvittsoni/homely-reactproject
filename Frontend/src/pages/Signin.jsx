import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { AuthPage as data } from "../Component/constants/Index";

export default function Signin() {

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        identifier,
        password,
      });

      setMsg(res.data.message);

      if (res.data.message === "Login successful") {
        setTimeout(() => {
          navigate("/");
        }, 1000);
      }

    } catch (err) {
      setMsg(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="min-h-screen flex items-center py-32 justify-center bg-gray-100 dark:bg-[#050505] transition-all">

      <div className="
        bg-white dark:bg-[#0a0a0a]
        p-10 sm:p-12 w-[92%] sm:w-[480px]
        border border-gray-200 dark:border-white/10
        shadow-2xl shadow-black/10 dark:shadow-white/10 rounded-2xl
      ">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img src={data.logo} className="hidden dark:block w-32" />
          <img src={data.logoDark} className="block dark:hidden w-32" />
        </div>

        {/* Social buttons */}
        <div className="flex gap-4">
          <button className="
            flex-1 py-3 rounded-xl border border-gray-300 dark:border-white/10
            flex items-center justify-center gap-3
            bg-gray-50 dark:bg-[#111]
            text-gray-800 dark:text-gray-200
            hover:bg-gray-100 dark:hover:bg-[#1a1a1a]
            transition
          ">
            <img src={data.googleIcon} className="w-5 h-5" />
            {data.signin.google}
          </button>

          <button className="
            flex-1 py-3 rounded-xl border border-gray-300 dark:border-white/10
            flex items-center justify-center gap-3
            bg-gray-50 dark:bg-[#111]
            text-gray-800 dark:text-gray-200
            hover:bg-gray-100 dark:hover:bg-[#1a1a1a]
            transition
          ">
            <img src={data.githubIcon} className="w-5 h-5" />
            {data.signin.github}
          </button>
        </div>

        {/* OR */}
        <div className="flex items-center gap-4 my-8">
          <span className="flex-1 h-[1px] bg-gray-300 dark:bg-white/10"></span>
          <span className="text-gray-500 dark:text-gray-400">OR</span>
          <span className="flex-1 h-[1px] bg-gray-300 dark:bg-white/10"></span>
        </div>

        {/* FORM */}
        <div className="space-y-4">

          <input
            type="email"
            placeholder={data.fields.email}
            className="
              w-full px-4 py-3 rounded-xl
              bg-gray-50 dark:bg-[#111]
              border border-gray-300 dark:border-white/10
              text-gray-900 dark:text-gray-100
              placeholder-gray-500 dark:placeholder-gray-500
              outline-none focus:ring-2 focus:ring-homely
            "
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />

          <input
            type="password"
            placeholder={data.fields.password}
            className="
              w-full px-4 py-3 rounded-xl
              bg-gray-50 dark:bg-[#111]
              border border-gray-300 dark:border-white/10
              text-gray-900 dark:text-gray-100
              placeholder-gray-500 dark:placeholder-gray-500
              outline-none focus:ring-2 focus:ring-homely
            "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            className="
              w-full py-3 rounded-xl
              bg-homely hover:bg-homely/90
              text-white font-semibold
              transition
            "
            onClick={handleLogin}
          >
            {data.signin.button}
          </button>

          {msg && (
            <p className="text-center text-red-500 dark:text-red-400">
              {msg}
            </p>
          )}
        </div>

        {/* Forgot password */}
        <p className="text-center mt-6 text-gray-700 dark:text-gray-300 hover:text-homely dark:hover:text-homely">
          <Link to="#" className="hover:underline">
            {data.signin.forgpassword}
          </Link>
        </p>

        {/* Bottom text */}
        <p className="text-center mt-4 text-gray-600 dark:text-gray-400">
          {data.signin.bottomText}{" "}
          <Link to={data.signin.route} className="text-homely hover:underline">
            {data.signin.bottomLink}
          </Link>
        </p>

      </div>
    </div>
  );
}
