import { useState } from "react";

export default function Home() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchTrends = async () => {
    if (!keyword.trim()) return;
    setLoading(true);
    setResults([]);
    try {
      const res = await fetch(`/api/trends?keyword=${encodeURIComponent(keyword)}`);
      const data = await res.json();
      setResults(data.related || []);
    } catch (err) {
      console.error(err);
      alert("Gagal mengambil data");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>Google Trends Finder</h1>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Masukkan kata kunci..."
        style={{ padding: 8, width: "300px", marginRight: 8 }}
      />
      <button onClick={searchTrends}>Cari</button>

      {loading && <p>Loading...</p>}

      {results.length > 0 && (
        <ul>
          {results.map((item, idx) => (
            <li key={idx}>
              {item.query} — <strong>{item.value}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
