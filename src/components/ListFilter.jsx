export default function ListFilter() {
  const [query, setQuery] = useState("");
  const [items] = useState(["React", "Vue", "Angular"]);

  return (
    <>
      <input onChange={(e) => setQuery(e.target.value)} />
      <ul>
        {items.map((item) => (
          <li>{item}</li> // filter belum diterapkan
        ))}
      </ul>
    </>
  );
}
