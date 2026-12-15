// 把裸網域（例如 example.com）301 轉址到 www.example.com，其餘請求直接回傳靜態檔案
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const apex = env.APEX_DOMAIN;
    if (apex && url.hostname === apex) {
      url.hostname = `www.${apex}`;
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
