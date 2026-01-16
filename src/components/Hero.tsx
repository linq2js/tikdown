import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, Loader2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface HeroProps {
  onSearch: (url: string) => void;
  isLoading: boolean;
}

export function Hero({ onSearch, isLoading }: HeroProps) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    if (!url.includes("tiktok.com")) {
      toast.error("Please enter a valid TikTok URL");
      return;
    }

    onSearch(url);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setUrl(text);
    } catch (err) {
      console.error("Failed to read clipboard", err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center pt-20 pb-10 px-4 text-center z-10 relative">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span className="text-sm font-medium text-amber-100/90">
            Fast, Free & No Watermarks
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold font-heading tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/50 mb-6 drop-shadow-sm">
          TikTok Downloader
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-light">
          Experience the premium way to save your favorite TikTok videos
          directly to your device. No signups, no limits.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.4 }}
        onSubmit={handleSubmit}
        className="w-full max-w-2xl relative group"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300" />
        <div className="relative flex items-center bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl ring-1 ring-white/5 group-focus-within:ring-pink-500/50 transition-all">
          <div className="pl-4 text-slate-500">
            <Search className="w-6 h-6" />
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste TikTok video URL here..."
            className="flex-1 bg-transparent border-none text-white placeholder:text-slate-500 focus:ring-0 text-lg px-4 py-3 min-w-0"
            disabled={isLoading}
          />
          <div className="flex items-center space-x-2 pr-2">
            {!url && (
              <button
                type="button"
                onClick={handlePaste}
                className="hidden md:flex items-center text-xs font-medium font-heading text-slate-400 hover:text-white transition-colors uppercase tracking-wider"
              >
                Paste
              </button>
            )}
            <button
              type="submit"
              disabled={isLoading || !url}
              className={cn(
                "px-6 py-3 rounded-xl font-bold text-white shadow-lg transition-all duration-200 flex items-center",
                isLoading || !url
                  ? "bg-slate-700 opacity-50 cursor-not-allowed"
                  : "bg-gradient-to-r from-pink-500 to-violet-600 hover:shadow-pink-500/25 active:scale-95"
              )}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Download"
              )}
            </button>
          </div>
        </div>
      </motion.form>
    </div>
  );
}
