export default function ModalExample() {
  const modalRef = useRef();

  const open = () => (modalRef.current.style.display = "block");

  return (
    <div>
      <button onClick={open}>Open Modal</button>
      <div ref={modalRef}>Hello</div>
    </div>
  );
}
