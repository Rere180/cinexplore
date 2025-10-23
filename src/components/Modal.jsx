import { useRef, useEffect, useState } from "react";

export default function Modal() {
  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  // ❌ BUG VERSION
  // Input tidak otomatis fokus, dan halaman tetap bisa di-scroll.
  /*
  useEffect(() => {
    if (open) inputRef.current.focus();
  }, [open]);
  */

  // ✅ FIX VERSION
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [open]);

  return (
    <div style={{ padding: 16 }}>
      <h2>Modal</h2>
      <button onClick={() => setOpen(true)}>Open Modal</button>

      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div style={{ background: "#fff", padding: 20, borderRadius: 8 }}>
            <input ref={inputRef} placeholder="Type something..." />
            <button onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
