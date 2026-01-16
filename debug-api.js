const Tiktok = require("@tobyg74/tiktok-api-dl");

async function test() {
  const url =
    "https://www.tiktok.com/@cutebabyvideos08/video/7591390524511112503?is_from_webapp=1&sender_device=pc";
  try {
    const data = await Tiktok.Downloader(url, { version: "v1" });
    console.log(JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(error);
  }
}

test();
