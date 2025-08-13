import googleTrends from "google-trends-api";

export default async function handler(req, res) {
  const { keyword } = req.query;
  if (!keyword) {
    return res.status(400).json({ error: "Keyword is required" });
  }

  try {
    const results = await googleTrends.relatedQueries({
      keyword,
      geo: "US",
      hl: "en-US"
    });

    const parsed = JSON.parse(results);
    const related = parsed?.default?.rankedList?.[0]?.rankedKeyword?.map(item => ({
      query: item.query,
      value: item.value
    })) || [];

    res.status(200).json({ related });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Gagal mengambil data Google Trends" });
  }
}
