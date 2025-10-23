import { useMemo } from "react";

function heavyComputation(items) {
  console.log("Heavy computation running...");
  return items.map((item, i) => `${i + 1}. ${item.toUpperCase()}`);
}

export default function ExpensiveList({ items }) {
  // ❌ BUG VERSION
  // Setiap render, fungsi berat ini dijalankan ulang.
  /*
  const computed = heavyComputation(items);
  */

  // ✅ FIX VERSION
  const computed = useMemo(() => heavyComputation(items), [items]);

  return (
    <div style={{ padding: 16 }}>
      <h2>Expensive List</h2>
      <ul>
        {computed.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
