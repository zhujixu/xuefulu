export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/time') {
      return new Response(JSON.stringify({ t: Date.now() }), {
        headers: {
          'content-type': 'application/json; charset=utf-8',
          'cache-control': 'no-store, no-cache, must-revalidate',
          'access-control-allow-origin': '*',
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
