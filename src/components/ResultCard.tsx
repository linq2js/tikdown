import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download,
  Music,
  Share2,
  Heart,
  MessageCircle,
  Check,
  Loader2,
} from "lucide-react";
import { DownloadButton } from "./DownloadButton"; // Assuming you might not need this anymore for the simplified UI, but keeping it if used
import { cn } from "@/lib/utils";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { toast } from "sonner"; // Assuming you have sonner installed

interface ResultCardProps {
  data: any;
}

export function ResultCard({ data }: ResultCardProps) {
  const [selectedImages, setSelectedImages] = useState<string[]>([]);
  const [isZipping, setIsZipping] = useState(false);

  if (!data || data.status !== "success") return null;

  const result = data.result;
  const video = result.video || {};
  const author = result.author || {};
  const stats = result.stats || {};
  const images = result.images || [];
  const isImageSlider = images.length > 0;

  // Initialize selected images when data *changes* (using author.uniqueId or url as key logic, or just simple effect with deep comparison check via JSON)
  React.useEffect(() => {
    if (isImageSlider) {
      setSelectedImages(images);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data.result?.id, images.length]); // Use ID or length to avoid infinite loop on array reference change

  const toggleImage = (imgUrl: string) => {
    if (selectedImages.includes(imgUrl)) {
      setSelectedImages(selectedImages.filter((url) => url !== imgUrl));
    } else {
      setSelectedImages([...selectedImages, imgUrl]);
    }
  };

  const downloadImages = async () => {
    if (selectedImages.length === 0) return;
    setIsZipping(true);
    try {
      const zip = new JSZip();
      const promises = selectedImages.map(async (url, i) => {
        // Fetch through a proxy or use a method to avoid CORS if needed.
        // For now, attempting direct fetch. If this fails due to CORS, we might need a backend proxy.
        // TikTok CDN usually serves images with CORS headers allowed for GET.
        const response = await fetch(url);
        const blob = await response.blob();
        zip.file(`image_${i + 1}.jpeg`, blob);
      });

      await Promise.all(promises);
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(content, `tiktok_images_${author.uniqueId}.zip`);
      toast.success("Images downloaded successfully!");
    } catch (error) {
      console.error("Download failed", error);
      toast.error(
        "Failed to download images. CORS might be blocking direct access."
      );
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/5 backdrop-blur-md rounded-3xl overflow-hidden border border-white/10 shadow-2xl max-w-4xl mx-auto mt-12 mb-20"
    >
      <div className="flex flex-col md:flex-row">
        {/* Preview / Image Grid Side */}
        <div
          className={cn(
            "bg-black/40 relative group",
            isImageSlider ? "md:w-1/2" : "md:w-1/3"
          )}
        >
          {!isImageSlider ? (
            <div className="aspect-[9/16] relative">
              <img
                src={result.cover || video.cover}
                alt="Video thumbnail"
                className="w-full h-full object-cover"
              />
              {/* Simplified Overlay: Just a play/download indicator if desired, or nothing */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                <div className="flex items-center space-x-2 text-white/90">
                  <Download className="w-5 h-5" />
                  <span className="text-sm font-medium">Ready to download</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="aspect-[9/16] overflow-y-auto p-4 custom-scrollbar">
              <div className="grid grid-cols-2 gap-3">
                {images.map((img: string, idx: number) => (
                  <div
                    key={idx}
                    onClick={() => toggleImage(img)}
                    className={cn(
                      "relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer border-2 transition-all",
                      selectedImages.includes(img)
                        ? "border-pink-500 ring-2 ring-pink-500/30"
                        : "border-transparent opacity-60 hover:opacity-100"
                    )}
                  >
                    <img
                      src={img}
                      alt={`Slide ${idx}`}
                      className="w-full h-full object-cover"
                    />
                    <div
                      className={cn(
                        "absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center transition-colors",
                        selectedImages.includes(img)
                          ? "bg-pink-500 text-white"
                          : "bg-black/50 text-white/50"
                      )}
                    >
                      <Check className="w-3 h-3" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Content Side */}
        <div
          className={cn(
            "p-8 flex flex-col",
            isImageSlider ? "md:w-1/2" : "md:w-2/3"
          )}
        >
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
            {isImageSlider ? (
              <>
                <h4 className="text-sm font-bold font-heading text-slate-400 uppercase tracking-wider mb-2">
                  Download Images ({selectedImages.length})
                </h4>
                <button
                  onClick={downloadImages}
                  disabled={isZipping || selectedImages.length === 0}
                  className="w-full bg-gradient-to-r from-pink-500 to-violet-600 text-white hover:opacity-90 shadow-lg hover:shadow-pink-500/25 px-6 py-3 rounded-xl font-semibold font-heading transition-all duration-200 active:scale-95 disabled:opacity-50 flex items-center justify-center"
                >
                  {isZipping ? (
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  ) : (
                    <Download className="w-5 h-5 mr-2" />
                  )}
                  {isZipping ? "Creating Zip..." : "Download Selected"}
                </button>
              </>
            ) : (
              <>
                <h4 className="text-sm font-bold font-heading text-slate-400 uppercase tracking-wider mb-2">
                  Download Video
                </h4>
                <div className="grid grid-cols-1 gap-3">
                  <a
                    href={video.playAddr?.[0] || video.noWatermark}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-pink-500 to-violet-600 text-white hover:opacity-90 shadow-lg hover:shadow-pink-500/25 inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold font-heading transition-all duration-200 active:scale-95"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download No Watermark
                  </a>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
