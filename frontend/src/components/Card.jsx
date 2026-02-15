export default function Card({ children }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
      {children}
    </div>
  );
}
