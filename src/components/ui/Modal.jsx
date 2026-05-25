export default function Modal({ title, children, onClose }) {
    return (
      <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-0 sm:items-center sm:p-4">
        <div className="max-h-[92vh] w-full overflow-y-auto rounded-t-3xl bg-white p-4 shadow-xl sm:max-w-3xl sm:rounded-3xl sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="text-xl font-black">{title}</h2>
            <button
              onClick={onClose}
              className="rounded-xl bg-slate-100 px-3 py-2 text-sm font-black"
              type="button"
            >
              ✕
            </button>
          </div>
  
          {children}
        </div>
      </div>
    );
  }
  