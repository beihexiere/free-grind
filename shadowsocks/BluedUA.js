// BluedUA — Shadowrocket / Surge / Quantumult X 脚本
//
// 仅将 Blued 请求 UA 末尾的 app/7 替换为 app/8，保留原 UA 所有其他字段。
// 同时处理 Blued 自定义的小写 "ua" header。

const TARGET_VERSION = "8";

function patch(header) {
  if (!header) return header;
  return header.replace(/\bapp\/\d+(\.\d+)*$/, "app/" + TARGET_VERSION);
}

function onRequest(request) {
  if (!request || !request.headers) return;

  const ua = request.headers["User-Agent"]
          || request.headers["ua"];
  if (!ua) return;

  const patched = patch(ua);
  if (patched === ua) return;

  request.headers["User-Agent"] = patched;
  request.headers["ua"]         = patched;

  if (request.options && request.options.headers) {
    request.options.headers["User-Agent"] = patched;
    request.options.headers["ua"]         = patched;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { onRequest };
}
