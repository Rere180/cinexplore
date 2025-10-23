import { useState, useEffect } from "react";

export default function ResizeListener() {
  const [width, setWidth] = useState(window.innerWidth);

  // ❌ BUG VERSION
  // Menambah listener baru di setiap render tanpa cleanup.
  /*
  useEffect(() => {
    window.addEventListener("resize", () => setWidth(window.innerWidth));
  });
  */

  // ✅ FIX VERSION
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>Resize Listener</h2>
      <p>Current width: {width}px</p>
    </div>
  );
}
