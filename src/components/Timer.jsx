import { useEffect, useState } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);

  // ❌ BUG VERSION
  // Interval tidak pernah dihapus ketika komponen di-unmount.
  /*
  useEffect(() => {
    setInterval(() => setSeconds(s => s + 1), 1000);
  }, []);
  */

  // ✅ FIX VERSION
  useEffect(() => {
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>Timer</h2>
      <p>Elapsed: {seconds}s</p>
    </div>
  );
}
