// Tagged store links: each one says where the player came from, so App Store Connect (Analytics > Acquisition >
// Campaigns) and Play Console (Acquisition, by UTM campaign) count downloads per source.
// shobelgames.com            -> source "website"
// shobelgames.com/?src=X     -> source X (letters, digits, _ and - only)
// shobelgames.com/ig         -> source "instagram" (the Instagram bio link; phones go straight to their store)
// shobelgames.com/tt         -> source "tiktok" (the TikTok bio link, same way)
var STORE = (function () {
  var APPLE_PT = "118849584"; // Apple provider token (App Store Connect > Analytics > Campaigns > Generate link: the pt= value)
  function clean(s) { s = String(s || "").toLowerCase().replace(/[^a-z0-9_-]/g, "").slice(0, 40); return s || "website"; }
  function apple(src) { return (APPLE_PT ? "https://apps.apple.com/app/apple-store/id6829385460" : "https://apps.apple.com/app/id6829385460") + (APPLE_PT ? "?pt=" + APPLE_PT + "&ct=" + src + "&mt=8" : ""); }
  function play(src) { return "https://play.google.com/store/apps/details?id=com.shobel.idlerpg&referrer=" + encodeURIComponent("utm_source=" + src + "&utm_medium=link&utm_campaign=" + src); }
  function platform() { var ua = navigator.userAgent || ""; if (/android/i.test(ua)) return "android";
    if (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios"; return ""; }
  return { clean: clean, apple: apple, play: play, platform: platform };
})();
