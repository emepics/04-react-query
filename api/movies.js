import axios from "axios";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end();
  }

  const query = req.query.query;
  if (typeof query !== "string" || !query.trim() || query.length > 200) {
    return res.status(400).json({ error: "Invalid search query" });
  }

  const page = Number(req.query.page ?? 1);
  if (!Number.isInteger(page) || page < 1 || page > 500)
    return res.status(400).json({ error: "Invalid page" });
  const token = process.env.TMDB_TOKEN;
  if (!token) {
    return res.status(503).json({ error: "Movie search is not configured" });
  }

  try {
    const { data } = await axios.get(
      "https://api.themoviedb.org/3/search/movie",
      {
        params: { query: query.trim(), page },
        headers: { Authorization: "Bearer " + token },
        timeout: 8000,
        maxRedirects: 0,
      },
    );
    return res.status(200).json({
      results: data.results,
      total_pages: Math.min(data.total_pages, 500),
    });
  } catch {
    return res.status(502).json({ error: "Movie search unavailable" });
  }
}
