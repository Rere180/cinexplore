import Counter from "../components/Counter";
import ListFilter from "../components/ListFilter";
import Timer from "../components/Timer";
import Modal from "../components/Modal";
import ExpensiveList from "../components/ExpensiveList";
import ResizeListener from "../components/ResizeListener";

export default function Playground() {
  return (
    <div style={{ padding: 20 }}>
      <h1> Bug Hunt Playground </h1>
      <Counter />
      <ListFilter />
      <Timer />
      <ModalExample />
      <ExpensiveList items={[1, 2, 3, 4]} />
      <ResizeListener />
    </div>
  );
}
