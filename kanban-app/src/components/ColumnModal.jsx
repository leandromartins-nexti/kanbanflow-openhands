import { useState, useEffect } from 'react'

function ColumnModal({ isOpen, onClose, onSave, editingColumn, darkMode }) {
  const [title, setTitle] = useState('')

  useEffect(() => {
    if (editingColumn) {
      setTitle(editingColumn.title)
    } else {
      setTitle('')
    }
  }, [editingColumn, isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      onSave(title.trim())
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`relative w-full max-w-md mx-4 p-6 rounded-xl shadow-2xl animate-fade-in ${
        darkMode
          ? 'bg-dark-bg-secondary border-dark-border'
          : 'bg-light-bg-secondary border-light-border'
      } border`}>
        <h2 className="text-lg font-heading font-semibold mb-4">
          {editingColumn ? 'Editar Coluna' : 'Nova Coluna'}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Nome da Coluna
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Digite o nome da coluna"
              autoFocus
              className={`w-full px-4 py-3 rounded-lg transition-all duration-200 ${
                darkMode
                  ? 'bg-dark-bg-tertiary border-dark-border text-gray-100 placeholder-gray-600 focus:border-accent-primary'
                  : 'bg-light-bg-tertiary border-light-border text-gray-900 placeholder-gray-400 focus:border-accent-primary'
              } border focus:outline-none focus:ring-2 focus:ring-accent-primary/20`}
            />
          </div>

          <div className="flex gap-3">
            <button
              type="button"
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
              type="submit"
              disabled={!title.trim()}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                title.trim()
                  ? 'bg-accent-primary text-white hover:bg-emerald-400'
                  : 'bg-gray-400 text-gray-200 cursor-not-allowed'
              }`}
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ColumnModal