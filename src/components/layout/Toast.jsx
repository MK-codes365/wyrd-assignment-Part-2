export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      <span>{toast.message}</span>
      {toast.onUndo && (
        <button
          type="button"
          className="toast-undo"
          onClick={() => {
            toast.onUndo();
            onDismiss();
          }}
        >
          Undo
        </button>
      )}
    </div>
  );
}
