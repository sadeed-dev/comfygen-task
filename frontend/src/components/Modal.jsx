import Card from "./Card";
import Button from "./Button";

export default function Modal({ open, title, children, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#f6f7fb]/80 p-4">
      <div className="w-full max-w-lg">
        <Card>
          <div className="flex items-center justify-between border-b border-[#e5e7eb] p-4">
            <h3 className="text-lg font-semibold text-[#222]">{title}</h3>
            <button onClick={onClose} className="text-[#888] cursor-pointer hover:text-[#222]">✕</button>
          </div>
          <div className="p-4">{children}</div>
          <div className="flex justify-end gap-2 border-t border-[#e5e7eb] p-4">
            <Button className="cursor-pointer bg-[#e5e7eb] text-[#222] hover:bg-[#e0e7ff]" onClick={onClose}>
              Close
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
