export default function Timer() {
  const [time, setTime] = useState(0);
  setInterval(() => setTime(time + 1), 1000); // tanpa cleanup & double render
  return <h3>Time: {time}</h3>;
}
