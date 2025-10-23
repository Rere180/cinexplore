// src/components/ListFilter.jsx
import { useMemo, useState } from "react";

export default function ListFilter() {
  const [query, setQuery] = useState("");
  const items = ["react", "vue", "angular", "svelte"];

  // ❌ BUG: filter dijalankan setiap render tanpa memo
  const filtered = useMemo(
    () =>
  items.filter((i) =>
    i.toLowerCase().includes(query.toLowerCase())
  ),
  [query]
);

  return (
    <div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Cari framework..."
      />
      <ul>
        {filtered.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
