import { useEffect, useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  // BUG version
  // useEffect tanpa depedency + interval jalan berkali-kali (rendr ganda)
  // setCount(count + 1) -> pakai value lama, bukan update terbaru
  // useEffect(() => {
  //  const id = setInterval(() => {
  //    setCount(count + 1) 
  //  }, 1000);
  // });

  //  FIXED VERSION
  // Tambahkan [] agar efek hanya jalan sekali
  // Gunakan updater function untuk akses state terbaru
  useEffect(() => {
    const id = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id); // cleanup agar tidak memory leak
  }, []);
  
  return <h2>Count: {count}</h2>;
}
