import { handle_api } from "./routes.js";
const prefix = "/api/server";

export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname.startsWith(prefix)) {
      url.pathname = url.pathname.slice(prefix.length) || "/";
    }
    const response = await handle_api(req, url);
    if (response) return response;
    return new Response("Not found", { status: 404 });
  },
};
