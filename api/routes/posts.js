import { config, db_query, json_response } from "../config.js";

export const handle_posts = async (req, method, pathname) => {
  if (pathname === "/api/posts" && method === "POST") {
    try {
      const form_data = await req.formData();
      const title = form_data.get("title")?.toString().trim();
      const preview = form_data.get("preview")?.toString().trim();
      const content = form_data.get("content")?.toString().trim();
      const tags = form_data.get("tags")?.toString().trim();
      const password = form_data.get("password");

      if (!password || password !== config.ADMIN_PASSWORD) {
        return json_response({ error: "The passwords don't match" }, 403);
      }
      if (!title || !preview || !content) {
        return json_response({ error: "All fields are required" }, 400);
      }
      if (title.length > 150 || preview.length > 500 || content.length > 50000) {
        return json_response({ error: "Content length limit exceeded" }, 400);
      }

      const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9а-яё\s]/g, "")
        .replace(/\s+/g, "-");

      await db_query({
        sql: `INSERT INTO posts (title, slug, preview, content, tags) VALUES (?, ?, ?, ?, ?)`,
        args: [title, slug, preview, content, tags],
      });

      return json_response({ success: true }, 201);
    } catch (err) {
      console.error(err);
      return json_response({ error: "Invalid Data or DB error" }, 400);
    }
  }

  if (pathname === "/api/posts" && method === "GET") {
    const result = await db_query("SELECT title, slug, preview, tags, created_at FROM posts ORDER BY created_at DESC");
    return json_response(result.rows);
  }

  if (pathname.startsWith("/api/posts/") && method === "GET") {
    const slug = pathname.replace("/api/posts/", "");
    const result = await db_query({
      sql: "SELECT * FROM posts WHERE slug = ?",
      args: [slug],
    });
    const post = result.rows[0];
    if (!post) return json_response({ error: "Post not found" }, 404);
    return json_response(post);
  }

  return null;
};
