import React from "react";
import { Github, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full py-8 text-center text-slate-400 text-sm">
      <div className="flex items-center justify-center space-x-4 mb-4">
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-slate-200 transition-colors"
        >
          <Github className="w-5 h-5" />
        </a>
      </div>
      <p className="flex items-center justify-center gap-1">
        Made with <Heart className="w-4 h-4 text-pink-500 fill-pink-500" /> by
        Antigravity
      </p>
    </footer>
  );
}
