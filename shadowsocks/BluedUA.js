// BluedUA — Shadowrocket / Surge / Quantumult X HTTP 请求脚本
// 拦截 *.blued.cn / *.irisgw.cn 的所有请求，将 User-Agent 改为 "app/8"
//
// 用法：
//   Shadowrocket / Surge / Quantumult X 配置文件 [Script] section 添加：
//   Blued_UA = type=http-request,pattern=^https?:\/\/.*\.(blued\.cn|irisgw\.cn)\/,script-path=https://raw.githubusercontent.com/<你的用户名>/free-grind/development/shadowsocks/BluedUA.js,requires-body=false

const TARGET_UA = "app/8";

function onRequest(request) {
  if (!request) return;

  // 确保 headers 对象存在
  if (!request.headers) {
    request.headers = {};
  }

  // 1) 替换 User-Agent（标准写法）
  request.headers["User-Agent"] = TARGET_UA;

  // 2) 同时处理常见变体（有些 app 会用小写或不同 header 名）
  request.headers["user-agent"] = TARGET_UA;
  request.headers["X-User-Agent"] = TARGET_UA;

  // 3) 如果脚本引擎支持 options.headers
  if (request.options && request.options.headers) {
    request.options.headers["User-Agent"] = TARGET_UA;
    request.options.headers["user-agent"] = TARGET_UA;
  }
}

// 兼容不同脚本引擎：Shadowrocket / Surge 调 onRequest, Quantumult X 也一样
if (typeof module !== "undefined" && module.exports) {
  module.exports = { onRequest };
}
