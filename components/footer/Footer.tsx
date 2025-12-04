import React from "react";

import { Heart } from "lucide-react";
import Logo from "../navbar/Logo";

const Footer = () => {
  return (
    <footer className="w-full bg-black/80 backdrop-blur-md border-t border-gray-800/50 shadow-2xl shadow-black/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row items-center justify-between space-y-6 md:space-y-0">
          {/* Logo Section */}
          <div className="flex flex-col items-center md:items-start">
            <div className=" transform scale-75">
              <Logo />
            </div>
            <p className="text-gray-400 text-xs mt-2 text-center md:text-left">
              Your ultimate movie & series destination
            </p>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-center text-gray-400 text-sm">
            <span>Made with</span>
            <Heart
              className="h-4 w-4 text-red-500 fill-current animate-pulse"
              aria-hidden="true"
            />
            <span>© {new Date().getFullYear()} Monster Movie</span>
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="mt-8 pt-6 border-t border-gray-800/50">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
          <p className="text-gray-500 text-xs">
            Powered by TMDB API • Next.js 15 • Tailwind CSS
          </p>
          <p className="text-gray-500 text-xs">
            All movie data provided by The Movie Database
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
