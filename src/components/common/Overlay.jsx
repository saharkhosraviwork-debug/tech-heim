export default function Overlay({ onClick }) {
  return (
    <div
      onClick={onClick}
      className="fixed inset-x-0 bottom-0 top-0 z-20 bg-black/40"
    />
  );
}
