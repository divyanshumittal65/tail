"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] =
    useState(false);

  useEffect(() => {
    const token =
      localStorage.getItem("token");

    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "/login";
  };

  return (
    <nav className="bg-white shadow-md">
  <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
    
    <Link
      href="/"
      className="text-xl font-bold flex items-center gap-2 hover:opacity-80 transition-opacity"
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="currentColor" 
        className="w-6 h-6 text-blue-600"
      >
        <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 14.25 8ZM14.25 12a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 14.25 12ZM14.25 16a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75ZM3.623 18a5.625 5.625 0 0 1 10.004 0H3.623Z" />
      </svg>
      
      <span>Employee Directory</span>
    </Link>

    <div className="flex items-center gap-4">
      {!isLoggedIn ? (
        <>
          <Link
            href="/login"
            className="px-4 py-2 border rounded"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Signup
          </Link>
        </>
      ) : (
        <>
          <Link
            href="/dashboard"
            className="px-4 py-2 border rounded"
          >
            Dashboard
          </Link>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Logout
          </button>
        </>
      )}
    </div>
  </div>
</nav>
  );
}