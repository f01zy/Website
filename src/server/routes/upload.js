import { config, json_response } from "../config.js";

export const handle_upload = async (req, method) => {
  if (method !== "POST") return null;

  try {
    const form_data = await req.formData();
    const file = form_data.get("files") || form_data.get("file");
    const password = form_data.get("password");

    if (password !== config.ADMIN_PASSWORD) {
      return json_response({ error: "Forbidden" }, 403);
    }
    if (!file || file.size === 0) {
      return json_response({ error: "No file provided" }, 400);
    }

    const array_buf = await file.arrayBuffer();
    const blob = new Blob([array_buf], { type: file.type || "application/octet-stream" });
    const catbox_form = new FormData();
    const safe_name = (file.name || "upload.jpg").replace(/[^a-zA-Z0-9._-]/g, "_");
    catbox_form.append("reqtype", "fileupload");
    catbox_form.append("fileToUpload", blob, safe_name);

    if (config.CATBOX_USERHASH) {
      catbox_form.append("userhash", config.CATBOX_USERHASH.trim());
    }

    const res = await fetch("https://catbox.moe/user/api.php", {
      method: "POST",
      body: catbox_form,
    });

    const text = await res.text();
    if (!res.ok) {
      console.error("Catbox API Error:", res.status, text);
      throw new Error(`External upload failed: ${text || "Empty or invalid response"}`);
    }

    return json_response({ url: text.trim() }, 200);
  } catch (err) {
    console.error("Upload failed:", err);
    return json_response({ error: "Upload failed", details: err.message }, 500);
  }
};
