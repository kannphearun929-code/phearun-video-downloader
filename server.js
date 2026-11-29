const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const allowedHosts = [
  "tiktok.com", "www.tiktok.com", "vm.tiktok.com", "vt.tiktok.com",
  "facebook.com", "www.facebook.com", "m.facebook.com", "fb.watch"
];

function getPlatform(rawUrl) {
  let parsed;
  try { parsed = new URL(rawUrl); } catch { return null; }
  if (parsed.protocol !== "https:") return null;
  const host = parsed.hostname.toLowerCase();
  if (!allowedHosts.includes(host)) return null;
  return host.includes("facebook") || host === "fb.watch" ? "facebook" : "tiktok";
}

app.get("/api/health", (_req, res) => res.json({ ok: true, service: "PHEARUN VIDEO DOWNLOADER", version: "3.0.0" }));

app.post("/api/download", async (req, res) => {
  const rawUrl = typeof req.body?.url === "string" ? req.body.url.trim() : "";
  const platform = getPlatform(rawUrl);
  if (!platform) {
    return res.status(400).json({ error: "សូមបញ្ចូល HTTPS Link ត្រឹមត្រូវពី TikTok ឬ Facebook។" });
  }

  const providerUrl = process.env.PROVIDER_API_URL;
  const providerKey = process.env.PROVIDER_API_KEY;
  if (!providerUrl || !providerKey) {
    return res.status(503).json({
      error: "Backend បានដំណើរការ ប៉ុន្តែមិនទាន់កំណត់សេវា Provider ដែលមានសិទ្ធិទាញយកទេ។ សូមកំណត់ PROVIDER_API_URL និង PROVIDER_API_KEY នៅ Server។"
    });
  }

  try {
    const provider = new URL(providerUrl);
    if (provider.protocol !== "https:") throw new Error("Provider URL ត្រូវប្រើ HTTPS");
    const response = await fetch(provider.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${providerKey}`
      },
      body: JSON.stringify({ url: rawUrl, platform })
    });

    if (!response.ok) {
      return res.status(502).json({ error: `Provider មិនអាចដំណើរការបាន (HTTP ${response.status})។` });
    }

    const data = await response.json();
    const downloadUrl = data.downloadUrl || data.videoUrl;
    if (typeof downloadUrl !== "string") {
      return res.status(502).json({ error: "Provider response មិនមាន downloadUrl ឬ videoUrl ទេ។" });
    }

    const file = new URL(downloadUrl);
    if (file.protocol !== "https:") {
      return res.status(502).json({ error: "Provider បានផ្ដល់ Link មិនមានសុវត្ថិភាព។" });
    }
    return res.json({ downloadUrl: file.toString() });
  } catch (err) {
    console.error("Download provider error:", err.message);
    return res.status(502).json({ error: "មានបញ្ហាក្នុងការតភ្ជាប់ Provider។ សូមពិនិត្យការកំណត់ Server។" });
  }
});

const port = process.env.PORT || 10000;
app.listen(port, "0.0.0.0", () => console.log(`PHEARUN downloader listening on ${port}`));
