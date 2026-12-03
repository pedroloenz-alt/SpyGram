module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const rawUsername = String(req.query?.username || "");
  const username = rawUsername.replace(/@/g, "").replace(/[^a-zA-Z0-9._]/g, "");
  if (!username) {
    return res.status(400).json({ error: "Username inválido." });
  }

  const apiKey = process.env.RAPIDAPI_KEY;
  const apiHost =
    process.env.RAPIDAPI_HOST ||
    "instagram-api-cheap-best-performance.p.rapidapi.com";

  if (!apiKey) {
    return res
      .status(500)
      .json({ error: "RAPIDAPI_KEY não configurada nas variáveis de ambiente da Vercel." });
  }

  try {
    const response = await fetch(
      `https://${apiHost}/profile?username=${encodeURIComponent(username)}`,
      {
        method: "GET",
        headers: {
          "x-rapidapi-key": apiKey,
          "x-rapidapi-host": apiHost,
        },
      }
    );

    if (!response.ok) {
      return res
        .status(response.status)
        .json({ error: "Erro ao consultar perfil na API." });
    }

    const payload = await response.json();
    const d = payload?.data || payload?.user || payload;

    if (!d || !d.username) {
      return res.status(404).json({ error: "Perfil não encontrado." });
    }

    return res.status(200).json({
      profile: {
        pk: d.pk || d.id || d.strong_id__ || "",
        username: d.username,
        full_name: d.full_name || d.username,
        biography: d.biography || "",
        media_count: d.media_count ?? 0,
        follower_count: d.follower_count ?? 0,
        following_count: d.following_count ?? 0,
        is_private: Boolean(d.is_private),
        is_verified: Boolean(d.is_verified),
        is_business: Boolean(d.is_business),
        profile_pic_url:
          d.hd_profile_pic_url_info?.url || d.profile_pic_url || "",
      },
    });
  } catch (err) {
    return res.status(500).json({ error: "Falha ao buscar dados do perfil." });
  }
};
