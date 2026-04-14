import { useState, useEffect } from 'react'

function TaskModal({ isOpen, onClose, onSave, editingTask, darkMode }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDescription(editingTask.description || '')
      setPriority(editingTask.priority || 'medium')
      setDueDate(editingTask.dueDate || '')
    } else {
      setTitle('')
      setDescription('')
      setPriority('medium')
      setDueDate('')
    }
  }, [editingTask, isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim()) {
      onSave({
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate,
      })
    }
  }

  const priorityOptions = [
    { value: 'high', label: 'Alta', color: 'bg-priority-high' },
    { value: 'medium', label: 'Média', color: 'bg-priority-medium' },
    { value: 'low', label: 'Baixa', color: 'bg-priority-low' },
  ]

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
          {editingTask ? 'Editar Tarefa' : 'Nova Tarefa'}
        </h2>

        <form onSubmit={handleSubmit}>
          {/* Title */}
          <div className="mb-4">
            <label className={`block text-sm font-medium mb-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Título <span className="text-priority-high">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Digite o título da tarefa"
              autoFocus
              className={`w-full px-4 py-3 rounded-lg transition-all duration-200 ${
                darkMode
                  ? 'bg-dark-bg-tertiary border-dark-border text-gray-100 placeholder-gray-600 focus:border-accent-primary'
                  : 'bg-light-bg-tertiary border-light-border text-gray-900 placeholder-gray-400 focus:border-accent-primary'
              } border focus:outline-none focus:ring-2 focus:ring-accent-primary/20`}
            />
          </div>

          {/* Description */}
          <div className="mb-4">
            <label className={`block text-sm font-medium mb-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Descrição
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Digite a descrição da tarefa"
              rows={3}
              className={`w-full px-4 py-3 rounded-lg transition-all duration-200 resize-none ${
                darkMode
                  ? 'bg-dark-bg-tertiary border-dark-border text-gray-100 placeholder-gray-600 focus:border-accent-primary'
                  : 'bg-light-bg-tertiary border-light-border text-gray-900 placeholder-gray-400 focus:border-accent-primary'
              } border focus:outline-none focus:ring-2 focus:ring-accent-primary/20`}
            />
          </div>

          {/* Priority */}
          <div className="mb-4">
            <label className={`block text-sm font-medium mb-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Prioridade
            </label>
            <div className="flex gap-2">
              {priorityOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setPriority(option.value)}
                  className={`flex-1 px-3 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                    priority === option.value
                      ? `${option.color} text-white`
                      : darkMode
                        ? 'bg-dark-bg-tertiary text-gray-400 hover:text-gray-200'
                        : 'bg-light-bg-tertiary text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Due Date */}
          <div className="mb-6">
            <label className={`block text-sm font-medium mb-2 ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Data de Entrega
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className={`w-full px-4 py-3 rounded-lg transition-all duration-200 ${
                darkMode
                  ? 'bg-dark-bg-tertiary border-dark-border text-gray-100 focus:border-accent-primary'
                  : 'bg-light-bg-tertiary border-light-border text-gray-900 focus:border-accent-primary'
              } border focus:outline-none focus:ring-2 focus:ring-accent-primary/20`}
            />
          </div>

          {/* Actions */}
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

export default TaskModal