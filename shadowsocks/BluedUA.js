// BluedUA — Shadowrocket / Surge / Quantumult X HTTP 请求脚本
//
// 拦截 *.blued.cn / *.irisgw.cn 请求，将 User-Agent 伪装成官方 Blued app。
//
// 官方 UA 格式（2026-12-09 Stream 抓包 argo.blued.cn 观察，逐字照抄）：
//   User-Agent: Mozilla/5.0 (iPhone; iOS 16.1.1; Scale/3.00; CPU iPhone OS 16_1_1 like Mac OS X)
//     iOS/160447_6.44.7_6972_0921 (Asia/Shanghai) AppleWebKit/605.1.15
//     (KHTML, like Gecko) Mobile/15E148 ibb/1.0.0 app/7
//
// 重要：Blued app 同时发两个 header —— User-Agent (标准) + ua (小写自定义)，
// 两个值完全一样。本脚本同时覆盖两者。
//
// 用法：见 BluedUA.example.conf

// 以下值均来自实际抓包，Blued 升级后记得更新
const IOS_VERSION = "16.1.1";           // 当前 iPhone 系统版本
const IOS_BUILD = "160447";             // iOS 内部 build number
const APP_BUILD = "6.44.7";             // Blued app 内部 build
const APP_VERSION = "7";                // Blued 大版本（Cookie 里是 app_version=7.49.3）
const IBK_TAG = "ibb/1.0.0";            // Blued 中间件 SDK tag（未知含义，但官方必带）
const IOS_DEVICE_BUILD = "15E148";      // iOS 系统 build 代码

const BLUED_UA =
  "Mozilla/5.0 (iPhone; iOS " + IOS_VERSION + "; Scale/3.00; " +
  "CPU iPhone OS " + IOS_VERSION.replace(/\./g, "_") + " like Mac OS X) " +
  "iOS/" + IOS_BUILD + "_" + APP_BUILD + "_6972_0921 (Asia/Shanghai) " +
  "AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/" + IOS_DEVICE_BUILD +
  " " + IBK_TAG + " app/" + APP_VERSION;

function onRequest(request) {
  if (!request) return;
  if (!request.headers) request.headers = {};

  // 标准 UA header
  request.headers["User-Agent"] = BLUED_UA;
  request.headers["user-agent"] = BLUED_UA;

  // Blued 自定义的小写 ua header（服务端可能查这个）
  request.headers["ua"] = BLUED_UA;

  // 某些脚本引擎把 headers 放在 options 里
  if (request.options && request.options.headers) {
    request.options.headers["User-Agent"] = BLUED_UA;
    request.options.headers["user-agent"] = BLUED_UA;
    request.options.headers["ua"] = BLUED_UA;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { onRequest };
}
