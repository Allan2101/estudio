import { useState, type ReactNode } from "react";
import { useEscape, useScrollLock } from "../lib/hooks";
import { IconClose } from "./art";

export function Modal({
  open,
  onClose,
  labelledBy,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
  className?: string;
}) {
  useScrollLock(open);
  useEscape(open, onClose);
  if (!open) return null;
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
      <button className="modal__backdrop" aria-label="Fechar" onClick={onClose} />
      <div className={`modal__panel ${className ?? ""}`}>
        <button className="modal__close" onClick={onClose} aria-label="Fechar">
          <IconClose />
        </button>
        {children}
      </div>
    </div>
  );
}

export function useModal<T>() {
  const [item, setItem] = useState<T | null>(null);
  return { item, open: (v: T) => setItem(v), close: () => setItem(null) };
}
