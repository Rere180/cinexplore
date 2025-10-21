export default function ExpensiveList({ items }) {
  const processed = items.map((i) => expensiveOperation(i));
  return processed.map((p) => <div>{p}</div>);
}
