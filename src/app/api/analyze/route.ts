import { NextResponse } from "next/server";
import Tiktok from "@tobyg74/tiktok-api-dl";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get("url");

  if (!url) {
    return NextResponse.json({ error: "URL is required" }, { status: 400 });
  }

  try {
    let data;
    try {
      console.log("Attempting v1 API...");
      data = await Tiktok.Downloader(url, { version: "v1" });

      if (data.status === "error") {
        throw new Error(data.message || "v1 failed");
      }
    } catch (v1Error) {
      console.warn("v1 API failed, attempting v2...", v1Error);

      try {
        const v2Data = await Tiktok.Downloader(url, { version: "v2" });

        if (v2Data.status === "success" && v2Data.result) {
          // Normalize v2 data to match v1 structure for frontend
          data = {
            status: "success",
            result: {
              ...v2Data.result,
              stats: {
                diggCount: v2Data.result.statistics?.likeCount,
                commentCount: v2Data.result.statistics?.commentCount,
                shareCount: v2Data.result.statistics?.shareCount,
              },
              video: {
                ...v2Data.result.video,
                // v2 might only return playAddr, use it for both if needed or leave downloadAddr undefined
                downloadAddr: v2Data.result.video?.playAddr,
              },
              images: v2Data.result.images,
              type: v2Data.result.type,
            },
          };
        } else {
          throw new Error("v2 also failed");
        }
      } catch (v2Error) {
        console.error("Both API versions failed");
        return NextResponse.json(
          {
            status: "error",
            message: "Failed to fetch video details after multiple attempts.",
          },
          { status: 500 }
        );
      }
    }

    // If we reach here, 'data' should contain a successful response from either v1 or normalized v2
    if (data && data.status === "success") {
      return NextResponse.json(data);
    } else {
      // This case should ideally be caught by the inner catch blocks, but as a fallback
      console.error("TikTok API Error: Unexpected state after attempts", data);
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
