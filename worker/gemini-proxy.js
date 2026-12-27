/**
 * 语析 · LexiRead 个人独享 Google Gemini 中转代理（Cloudflare Worker）
 *
 * 用途：
 * 1. 把你的 GEMINI_API_KEY 安全保存在 Cloudflare Worker 环境变量中，绝不暴露在 GitHub 公开代码里；
 * 2. 设置个人独享访问口令 ACCESS_PASSCODE，只有输入正确口令的你才能调用你的额度；
 * 3. 同时解决部分网络环境下直连 generativelanguage.googleapis.com 不稳定的问题。
 *
 * 部署步骤（免费额度极高，约 3 分钟完成）：
 * 1. 登录 https://dash.cloudflare.com -> Workers & Pages -> Create Worker；
 * 2. 将本文件全部代码粘贴进去并点击 Deploy；
 * 3. 进入 Worker 的 Settings -> Variables and Secrets，添加两个加密变量（Secret）：
 *    - GEMINI_API_KEY  = 你的 Google AI Studio API Key（从 https://aistudio.google.com/apikey 获取）
 *    - ACCESS_PASSCODE = 你自定义的个人独享口令（例如：my-study-2026）
 * 4. 回到「语析 · LexiRead」网站的「模型与独享配置」中：
 *    - API 中转地址 填写你的 Worker 域名（如 https://lexiread-gemini.你的名字.workers.dev）
 *    - 独享访问口令 填写你的 ACCESS_PASSCODE（此时网页端无需填写 Gemini API Key！）
 */

export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-Access-Token, x-goog-api-key, Authorization',
      'Access-Control-Max-Age': '86400',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    // 校验个人独享访问口令（如已在环境变量配置 ACCESS_PASSCODE）
    if (env.ACCESS_PASSCODE) {
      const provided = request.headers.get('X-Access-Token') || '';
      if (provided !== env.ACCESS_PASSCODE) {
        return new Response(
          JSON.stringify({
            error: {
              code: 401,
              message: '独享访问口令不正确或未填写，请在网站「模型与独享配置」中输入正确口令。',
            },
          }),
          {
            status: 401,
            headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
          }
        );
      }
    }

    const url = new URL(request.url);

    // 健康检查端点
    if (url.pathname === '/' || url.pathname === '/health') {
      return new Response(
        JSON.stringify({
          ok: true,
          service: 'LexiRead Personal Gemini Proxy',
          hasServerKey: Boolean(env.GEMINI_API_KEY),
          protected: Boolean(env.ACCESS_PASSCODE),
        }),
        {
          status: 200,
          headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }

    // 只允许转发到 Gemini API 路径
    if (!url.pathname.startsWith('/v1beta/') && !url.pathname.startsWith('/v1/')) {
      return new Response(
        JSON.stringify({ error: { code: 404, message: 'Unsupported proxy path.' } }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }

    const targetUrl = new URL(`https://generativelanguage.googleapis.com${url.pathname}${url.search}`);
    const apiKey = env.GEMINI_API_KEY || request.headers.get('x-goog-api-key') || url.searchParams.get('key');

    if (!apiKey) {
      return new Response(
        JSON.stringify({ error: { code: 400, message: 'Missing GEMINI_API_KEY on worker or request.' } }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
        }
      );
    }

    // 通过请求头安全传递 key，不在 URL 里重复泄露
    targetUrl.searchParams.delete('key');

    const upstreamResp = await fetch(targetUrl.toString(), {
      method: request.method,
      headers: {
        'Content-Type': request.headers.get('Content-Type') || 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: request.method === 'GET' || request.method === 'HEAD' ? undefined : request.body,
    });

    const respHeaders = new Headers(upstreamResp.headers);
    Object.entries(corsHeaders).forEach(([k, v]) => respHeaders.set(k, v));

    return new Response(upstreamResp.body, {
      status: upstreamResp.status,
      statusText: upstreamResp.statusText,
      headers: respHeaders,
    });
  },
};
