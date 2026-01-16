"use client";

import React, { useState } from "react";
import { Hero } from "@/components/Hero";
import { ResultCard } from "@/components/ResultCard";
import { Footer } from "@/components/Footer";
import { toast } from "sonner";

export default function Home() {
  const [data, setData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (url: string) => {
    setIsLoading(true);
    setData(null);

    try {
      const response = await fetch(
        `/api/analyze?url=${encodeURIComponent(url)}`
      );
      const result = await response.json();

      if (response.ok && result.status === "success") {
        setData(result);
        toast.success("Video fetched successfully!");
      } else {
        toast.error(result.error || "Failed to fetch video. Please try again.");
      }
    } catch (error) {
      toast.error("An unexpected error occurred.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col justify-between">
      <div className="container mx-auto px-4 w-full max-w-6xl">
        <Hero onSearch={handleSearch} isLoading={isLoading} />
        <ResultCard data={data} />
      </div>
      <Footer />
    </main>
  );
}
