import React from "react";
import { motion } from "framer-motion";
import { Download, Music, Share2, Heart, MessageCircle } from "lucide-react";
import { DownloadButton } from "./DownloadButton";

interface ResultCardProps {
  data: any; // Using any for flexibility with the API response, but should be typed in production
}

export function ResultCard({ data }: ResultCardProps) {
  if (!data || data.status !== "success") return null;

  const result = data.result;
  const video = result.video || {};
  const author = result.author || {};
  const music = result.music || {};
  const stats = result.stats || {};

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 shadow-2xl max-w-4xl mx-auto mt-12 mb-20"
    >
      <div className="flex flex-col md:flex-row">
        {/* Video Preview Side */}
        <div className="md:w-1/3 bg-black/40 relative group">
          <div className="aspect-[9/16] relative">
            <img
              src={result.cover || video.cover} // Fallback
              alt="Video thumbnail"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
              <a
                href={video.playAddr || video.noWatermark}
                target="_blank"
                rel="noreferrer"
                className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform"
              >
                <Download className="w-8 h-8 fill-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Content Side */}
        <div className="md:w-2/3 p-8 flex flex-col">
          {/* Author Info */}
          <div className="flex items-center space-x-4 mb-6">
            <img
              src={
                author.avatarThumb?.[0] ||
                author.avatar ||
                "https://github.com/shadcn.png"
              }
              alt={author.nickname}
              className="w-16 h-16 rounded-full border-2 border-pink-500 p-0.5"
            />
            <div>
              <h3 className="text-xl font-bold font-heading text-white">
                {author.nickname}
              </h3>
              <p className="text-slate-400">@{author.uniqueId}</p>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-300 text-sm mb-6 line-clamp-3">
            {result.desc}
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white/5 rounded-xl p-3 text-center">
              <Heart className="w-5 h-5 text-pink-500 mx-auto mb-1" />
              <span className="text-xs text-slate-400 font-medium">
                {stats.diggCount || stats.likes}
              </span>
            </div>
            <div className="bg-white/5 rounded-xl p-3 text-center">
              <MessageCircle className="w-5 h-5 text-blue-400 mx-auto mb-1" />
              <span className="text-xs text-slate-400 font-medium">
                {stats.commentCount || stats.comment}
              </span>
            </div>
            <div className="bg-white/5 rounded-xl p-3 text-center">
              <Share2 className="w-5 h-5 text-green-400 mx-auto mb-1" />
              <span className="text-xs text-slate-400 font-medium">
                {stats.shareCount || stats.share}
              </span>
            </div>
          </div>

          <div className="mt-auto space-y-3">
            <h4 className="text-sm font-bold font-heading text-slate-400 uppercase tracking-wider mb-2">
              Download Options
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <DownloadButton href={video.playAddr?.[0]} variant="primary">
                No Watermark
              </DownloadButton>

              <DownloadButton
                href={video.downloadAddr?.[0]}
                variant="secondary"
              >
                With Watermark
              </DownloadButton>

              <DownloadButton
                href={music.playUrl}
                variant="outline"
                icon={<Music className="w-4 h-4" />}
                className="sm:col-span-2"
              >
                Download Audio (MP3)
              </DownloadButton>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
