function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText, darkMode }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`relative w-full max-w-sm mx-4 p-6 rounded-xl shadow-2xl animate-fade-in ${
        darkMode
          ? 'bg-dark-bg-secondary border-dark-border'
          : 'bg-light-bg-secondary border-light-border'
      } border`}>
        <h2 className="text-lg font-heading font-semibold mb-2">
          {title}
        </h2>
        
        <p className={`mb-6 ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          {message}
        </p>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
              darkMode
                ? 'bg-dark-bg-tertiary text-gray-300 hover:bg-dark-border'
                : 'bg-light-bg-tertiary text-gray-700 hover:bg-gray-200'
            }`}
          >
            Cancelar
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-200 bg-priority-high text-white hover:bg-red-500"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal