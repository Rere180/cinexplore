// src/components/Timer.jsx
import { useState, useEffect } from "react";

export default function Timer() {
  const [time, setTime] = useState(0);

  // ❌ Tidak pernah dibersihkan
  useEffect(() => {
    const id = setInterval(() => setTime((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  return <p>Waktu: {time}s</p>;
}
