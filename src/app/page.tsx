"use client";

import { useEffect, useState } from "react";
import {
  FaGithub,
  FaTwitter,
  FaYoutube,
  FaEnvelope,
  FaGlobe,
} from "react-icons/fa";

const links = [
  {
    title: "Portfolio",
    url: "https://yourportfolio.com",
    icon: <FaGlobe />,
    clicks: "🔥 100+ clicks",
  },
  {
    title: "GitHub",
    url: "https://github.com/yourusername",
    icon: <FaGithub />,
    clicks: "🔥 120+ clicks",
  },
  {
    title: "Twitter",
    url: "https://twitter.com/yourusername",
    icon: <FaTwitter />,
    clicks: "🔥 90+ clicks",
  },
  {
    title: "YouTube",
    url: "https://youtube.com/@yourchannel",
    icon: <FaYoutube />,
    clicks: "🔥 200+ clicks",
  },
  {
    title: "Email",
    url: "mailto:youremail@example.com",
    icon: <FaEnvelope />,
    clicks: "🔥 60+ clicks",
  },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center px-4 text-white
      bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#0a0a0a]">

      <div className="w-full max-w-[480px] text-center">

        {/* Profile */}
        <div className="mb-10">
          <div className="w-24 h-24 mx-auto rounded-full bg-gray-700 mb-4" />
          <h1 className="text-xl font-semibold">Your Name</h1>
          <p className="text-gray-400 text-sm mt-1">
            Vibe Coder ✨ | Building cool stuff with AI
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-4">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col items-start px-5 py-4 rounded-2xl
              bg-[#1a1a1a]/80 backdrop-blur-md border border-white/5
              
              transition-all duration-300
              hover:scale-[1.03] active:scale-[0.97]
              hover:border-[#E50914]/50
              hover:shadow-[0_0_20px_rgba(229,9,20,0.25)]
              
              ${
                mounted
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >
              {/* Top Row */}
              <div className="flex items-center gap-4">
                <div className="text-[#E50914] text-lg">
                  {link.icon}
                </div>
                <span className="text-sm font-medium tracking-wide">
                  {link.title}
                </span>
              </div>

              {/* Analytics Badge */}
              <div className="mt-2 text-xs text-gray-400">
                {link.clicks}
              </div>

              {/* Glow overlay (extra subtle) */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none
                bg-gradient-to-r from-[#E50914]/10 via-transparent to-[#E50914]/10" />
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-gray-500 text-xs">
          Made with 💚 and vibes
        </div>
      </div>
    </main>
  );
}