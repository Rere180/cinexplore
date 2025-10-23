import { useMemo, useState, useCallback } from "react";

export default function ListFilter() {
  const [query, setQuery] = useState("");
  const items = ["Kopi", "Teh", "Susu", "Cokelat", "Air"];

  //  BUG VERSION
  // Fungsi filter inline -> setiap render, seluruh list difilter ulang.
  /*
  const filtered = items.filter(i => i.toLowerCase().includes(query.toLowerCase()));
  */

  //  FIX VERSION
  const filtered = useMemo(
    () => items.filter(i => i.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const handleChange = useCallback(e => setQuery(e.target.value), []);

  return (
    <div style={{ padding: 16 }}>
      <h2>List Filter</h2>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Cari item..."
      />
      <ul>
        {filtered.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
