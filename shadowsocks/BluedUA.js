// BluedUA — Shadowrocket / Surge / Quantumult X HTTP 请求脚本
//
// 拦截 *.blued.cn / *.irisgw.cn 请求，将 User-Agent 伪装成官方 Blued app。
// 官方 UA 格式（来自 Stream 抓包实际观察）：
//   Mozilla/5.0 (iPhone; CPU iPhone OS 16_1 like Mac OS X) AppleWebKit/605.1.15
//   (KHTML, like Gecko) Mobile/15E148 app/8.6.1
// 核心特征：结尾必须有 app/8.x.x，服务端以此识别是否官方 app。
//
// 用法：见 BluedUA.example.conf

// 想伪装成哪个平台就改这里（官方 iOS 抓包观察到的值）
const BLUED_APP_VERSION = "8.6.1";
const IOS_VERSION = "16_1";
const BUILD_NUMBER = "15E148";

// 和官方 app 一模一样的 UA 前缀 + app/X.X.X 结尾
const BLUED_UA =
  "Mozilla/5.0 (iPhone; CPU iPhone OS " +
  IOS_VERSION +
  " like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/" +
  BUILD_NUMBER +
  " app/" +
  BLUED_APP_VERSION;

function onRequest(request) {
  if (!request) return;

  if (!request.headers) {
    request.headers = {};
  }

  // 覆盖所有可能的 UA header 变体
  request.headers["User-Agent"] = BLUED_UA;
  request.headers["user-agent"] = BLUED_UA;

  // 同时给 options.headers 也写一份（某些脚本引擎从这里读）
  if (request.options && request.options.headers) {
    request.options.headers["User-Agent"] = BLUED_UA;
    request.options.headers["user-agent"] = BLUED_UA;
  }

  // 如果当前请求本身已经是 Blued app 发出的（UA 里已有 app/X），那就
  // 不需要改——避免重复注入。但这里不做判断，直接覆盖最保险。
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { onRequest };
}
