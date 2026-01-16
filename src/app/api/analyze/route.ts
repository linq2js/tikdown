import { NextResponse } from "next/server";
import Tiktok from "@tobyg74/tiktok-api-dl";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  try {
    const data = await Tiktok.Downloader(url, { version: "v1" });

    if (data.status === "success") {
      return NextResponse.json(data);
    } else {
      console.error("TikTok API Error:", data);
      return NextResponse.json(
        {
          error:
            "Failed to fetch video information. Please check the URL and try again.",
        },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
