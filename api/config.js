import { createClient } from "@libsql/client";

export const config = {
  CATBOX_USERHASH: process.env.CATBOX_USERHASH,
  LISTEN_BRAINZ_USERNAME: process.env.LISTEN_BRAINZ_USERNAME,
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
};

export const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export const json_response = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
