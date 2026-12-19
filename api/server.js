import { handle_api } from "./routes.js";

export default async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const response = await handle_api(req, url);

  if (response) {
    res.status(response.status);
    response.headers.forEach((value, key) => res.setHeader(key, value));
    const body = await response.text();
    res.send(body);
  } else {
    res.status(404).send("Not found");
  }
}
