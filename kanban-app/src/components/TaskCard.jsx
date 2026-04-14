import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

function TaskCard({ task, onEdit, onDelete, isDragging, darkMode }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({
    id: task.id,
    data: { type: 'task', task },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const priorityColors = {
    high: 'bg-priority-high',
    medium: 'bg-priority-medium',
    low: 'bg-priority-low',
  }

  const priorityTextColors = {
    high: 'text-priority-high',
    medium: 'text-priority-medium',
    low: 'text-priority-low',
  }

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString())

  const formatDate = (dateString) => {
    if (!dateString) return ''
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'short',
    })
  }

  if (isDragging) {
    return (
      <div className={`p-4 rounded-lg shadow-card-drag animate-pulse-glow ${
        darkMode
          ? 'bg-dark-bg-tertiary border-dark-border'
          : 'bg-light-bg-tertiary border-light-border'
      } border-2`}>
        <h4 className="font-medium text-sm mb-1 line-clamp-2">{task.title}</h4>
        {task.description && (
          <p className={`text-xs line-clamp-2 mb-2 ${
            darkMode ? 'text-gray-500' : 'text-gray-500'
          }`}>
            {task.description}
          </p>
        )}
        <div className="flex items-center gap-2">
          <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
            darkMode ? 'text-white' : 'text-white'
          } ${priorityColors[task.priority]}`}>
            {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Média' : 'Baixa'}
          </span>
          {task.dueDate && (
            <span className={`text-xs ${
              isOverdue ? 'text-priority-high' : darkMode ? 'text-gray-500' : 'text-gray-500'
            }`}>
              {formatDate(task.dueDate)}
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group p-4 rounded-lg transition-all duration-200 ${
        isSortableDragging ? 'opacity-50' : ''
      } ${
        darkMode
          ? 'bg-dark-bg-tertiary hover:bg-dark-border/50'
          : 'bg-light-bg-tertiary hover:bg-gray-100'
      } hover:shadow-card-hover hover:scale-[1.02]`}
    >
      {/* Header with actions */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-medium text-sm flex-1 line-clamp-2">{task.title}</h4>
        
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onEdit()
            }}
            className={`p-1 rounded transition-all duration-200 ${
              darkMode
                ? 'text-gray-500 hover:text-accent-secondary hover:bg-dark-bg-secondary'
                : 'text-gray-400 hover:text-accent-secondary hover:bg-light-bg-secondary'
            }`}
            aria-label="Editar tarefa"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 15.232l-4.464-4.488m2.016-2.016l4.488-4.464m0 2a1.5 1.5 0 102.832 2.832l-4.488 4.464m-2.016 2.016l-4.464 4.488a1.5 1.5 0 01-2.832 0l-4.464-4.488a1.5 1.5 0 010-2.832l4.464-4.488a1.5 1.5 0 012.832 0z" />
            </svg>
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className={`p-1 rounded transition-all duration-200 ${
              darkMode
                ? 'text-gray-500 hover:text-priority-high hover:bg-dark-bg-secondary'
                : 'text-gray-400 hover:text-priority-high hover:bg-light-bg-secondary'
            }`}
            aria-label="Excluir tarefa"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className={`text-xs line-clamp-2 mb-3 ${
          darkMode ? 'text-gray-500' : 'text-gray-500'
        }`}>
          {task.description}
        </p>
      )}

      {/* Footer with priority and date */}
      <div className="flex items-center justify-between">
        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
          darkMode ? 'text-white' : 'text-white'
        } ${priorityColors[task.priority]}`}>
          {task.priority === 'high' ? 'Alta' : task.priority === 'medium' ? 'Média' : 'Baixa'}
        </span>
        
        {task.dueDate && (
          <div className={`flex items-center gap-1 text-xs ${
            isOverdue ? 'text-priority-high font-medium' : darkMode ? 'text-gray-500' : 'text-gray-500'
          }`}>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{formatDate(task.dueDate)}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default TaskCard