const ALLOWED_HOSTS = ["cdninstagram.com", "fbcdn.net", "instagram.com"];

function isAllowedImageUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    return ALLOWED_HOSTS.some(
      (host) =>
        parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
    );
  } catch {
    return false;
  }
}

module.exports = async (req, res) => {
  const imageUrl = String(req.query?.url || "");
  if (!isAllowedImageUrl(imageUrl)) {
    return res.status(400).json({ error: "URL de imagem inválida." });
  }

  try {
    const upstream = await fetch(imageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });

    if (!upstream.ok) {
      return res.status(upstream.status).end();
    }

    const contentType =
      upstream.headers.get("content-type") || "image/jpeg";
    const buffer = Buffer.from(await upstream.arrayBuffer());

    res.setHeader("Content-Type", contentType);
    res.setHeader("Cache-Control", "public, max-age=3600");
    return res.status(200).send(buffer);
  } catch {
    return res.status(502).end();
  }
};
