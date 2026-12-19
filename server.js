import { handle_api } from "./api/routes.js";

Bun.serve({
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/api/server")) {
      url.pathname = url.pathname.slice("/api/server".length) || "/";
    }
    const response = await handle_api(req, url);
    if (response) return response;
    return new Response("Not found", { status: 404 });
  },
});
