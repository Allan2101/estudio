import { useEffect } from "react";
import { useBooking } from "../state/booking";
import { scrollToId } from "../lib/hooks";
import { IconClose } from "./art";

export function Toast() {
  const { state, hideToast, openWizard } = useBooking();
  const toast = state.toast;

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(hideToast, toast.actions ? 7000 : 4200);
    return () => window.clearTimeout(t);
  }, [toast, hideToast]);

  if (!toast) return null;

  return (
    <div className="toast" role="status" aria-live="polite" key={toast.id}>
      <div className="toast__body">
        <strong>{toast.title}</strong>
        {toast.body && <span>{toast.body}</span>}
      </div>
      {toast.actions && (
        <div className="toast__actions">
          <button
            className="btn btn--ghost btn--sm"
            onClick={() => {
              hideToast();
              scrollToId("boas-vindas");
            }}
          >
            Escolher boas-vindas
          </button>
          <button
            className="btn btn--primary btn--sm"
            onClick={() => {
              hideToast();
              openWizard(0);
            }}
          >
            Finalizar reserva
          </button>
        </div>
      )}
      <button className="toast__close" onClick={hideToast} aria-label="Fechar aviso">
        <IconClose />
      </button>
    </div>
  );
}
