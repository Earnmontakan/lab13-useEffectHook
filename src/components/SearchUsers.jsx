import { useState, useEffect } from "react";

export default function SearchUsers() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    // สร้าง AbortController เพื่อยกเลิก request ที่ค้างอยู่
    const controller = new AbortController();

    async function search() {
      setLoading(true);
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users?q=${query}`,
          { signal: controller.signal },
        );
        const data = await response.json();
        setResults(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    }

    // Delay search เล็กน้อย (debounce)
    const timer = setTimeout(search, 500);

    // Cleanup
    return () => {
      clearTimeout(timer);
      controller.abort(); // ยกเลิก fetch ที่ยังค้าง
    };
  }, [query]);

  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="🔍 ค้นหา users..."
        style={{
          padding: "8px",
          width: "100%",
          maxWidth: "300px",
          marginBottom: "10px",
        }}
      />

      {loading && <p>⏳ Searching...</p>}

      <ul style={{ listStyleType: "none", padding: 0 }}>
        {results.map((user) => (
          <li
            key={user.id}
            style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}
          >
            {user.name}
          </li>
        ))}
      </ul>
      {!loading && query && results.length === 0 && <p>ไม่พบผลลัพธ์</p>}
    </div>
  );
}
