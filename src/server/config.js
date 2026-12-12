import { createClient } from "@libsql/client";
import { join } from "path";

export const config = {
  CATBOX_USERHASH: Bun.env.CATBOX_USERHASH,
  LISTEN_BRAINZ_USERNAME: Bun.env.LISTEN_BRAINZ_USERNAME,
  ADMIN_PASSWORD: Bun.env.ADMIN_PASSWORD,
  PORT: Bun.env.PORT,
  ROOT_DIR: join(import.meta.dir, "..", ".."),
};

export const db = createClient({
  url: Bun.env.TURSO_DATABASE_URL,
  authToken: Bun.env.TURSO_AUTH_TOKEN,
});

export const json_response = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" },
  });
