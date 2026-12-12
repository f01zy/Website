import { db, json_response } from "../config.js";

export const handle_projects = async (req, method) => {
  if (method !== "GET") return null;
  const result = await db.execute("SELECT * FROM projects ORDER BY created_at DESC");
  return json_response(result.rows);
};
