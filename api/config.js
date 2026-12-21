import { createClient } from "@libsql/client";
import { join } from "path";

export const config = {
  TURSO_DATABASE_URL: Bun.env.TURSO_DATABASE_URL,
  TURSO_AUTH_TOKEN: Bun.env.TURSO_AUTH_TOKEN,
  CATBOX_USERHASH: Bun.env.CATBOX_USERHASH,
  LISTEN_BRAINZ_USERNAME: Bun.env.LISTEN_BRAINZ_USERNAME,
  ADMIN_PASSWORD: Bun.env.ADMIN_PASSWORD,
  PORT: Bun.env.PORT,
  ROOT_DIR: join(import.meta.dir, ".."),
};

export const db = createClient({
  url: config.TURSO_DATABASE_URL,
  authToken: config.TURSO_AUTH_TOKEN,
});

export const json_response = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
