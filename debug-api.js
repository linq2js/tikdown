const Tiktok = require("@tobyg74/tiktok-api-dl");

async function test() {
  const url =
    "https://www.tiktok.com/@toradrums/video/7578835602813095186?_r=1&u_code=dbhj4b398jdmdl&region=VN&mid=7578835662488390408&preview_pb=0&sharer_language=en&_d=e2hc2kg8ikiamc&share_item_id=7578835602813095186&source=h5_t&timestamp=1768554704&user_id=6810526521159156737&sec_user_id=MS4wLjABAAAAiecD76w2N0co1oQJV-FWGAEsOAvxQQ9Ewd_Embco9A9IrOe_GxC_c_z01dBRSbyf&item_author_type=2&social_share_type=0&utm_source=copy&utm_campaign=client_share&utm_medium=android&share_iid=7587546394690815761&share_link_id=ce310ea3-6b94-46fb-af66-bef2cae473ef&share_app_id=1180&ugbiz_name=MAIN&ug_btm=b2001&link_reflow_popup_iteration_sharer=%7B%22click_empty_to_play%22%3A1%2C%22dynamic_cover%22%3A1%2C%22follow_to_play_duration%22%3A-1.0%2C%22profile_clickable%22%3A1%7D&enable_checksum=1";

  console.log("--- Testing v1 ---");
  try {
    const data1 = await Tiktok.Downloader(url, { version: "v1" });
    console.log("v1 Status:", data1.status);
    if (data1.status === "error") console.log("v1 Message:", data1.message);
  } catch (e) {
    console.log("v1 Error:", e.message);
  }

  console.log("\n--- Testing v2 ---");
  try {
    const data2 = await Tiktok.Downloader(url, { version: "v2" });
    console.log("v2 Status:", data2.status);
    if (data2.status === "success") console.log(JSON.stringify(data2, null, 2));
  } catch (e) {
    console.log("v2 Error:", e.message);
  }

  console.log("\n--- Testing v3 ---");
  try {
    const data3 = await Tiktok.Downloader(url, { version: "v3" });
    console.log("v3 Status:", data3.status);
    if (data3.status === "success") console.log(JSON.stringify(data3, null, 2));
  } catch (e) {
    console.log("v3 Error:", e.message);
  }
}

test();
