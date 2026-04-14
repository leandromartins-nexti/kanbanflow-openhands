import { useSortable } from '@dnd-kit/sortable'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard'

function Column({
  column,
  tasks,
  onEdit,
  onDelete,
  onAddTask,
  onEditTask,
  onDeleteTask,
  darkMode,
}) {
  const {
    attributes,
    listeners,
    setNodeRef: setSortableRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: { type: 'column', column },
  })

  const { setNodeRef: setDroppableRef, isOver } = useDroppable({
    id: column.id,
    data: { type: 'column', column },
  })

  const style = {
    transform: transform ? `translate3d(${transform.x}px, ${transform.y}px, 0)` : undefined,
    transition,
  }

  return (
    <div
      ref={setSortableRef}
      style={style}
      className={`flex-shrink-0 w-80 flex flex-col rounded-xl transition-all duration-200 ${
        isDragging ? 'opacity-50' : ''
      } ${isOver ? 'ring-2 ring-drag' : ''} ${
        darkMode
          ? 'bg-dark-bg-secondary'
          : 'bg-light-bg-secondary'
      }`}
    >
      {/* Column header */}
      <div
        {...attributes}
        {...listeners}
        className={`flex items-center justify-between p-3 cursor-grab active:cursor-grabbing rounded-t-xl ${
          darkMode ? 'border-dark-border' : 'border-light-border'
        } border-b`}
      >
        <div className="flex items-center gap-2">
          <h3 className="font-heading font-semibold text-base truncate">{column.title}</h3>
          <span className={`flex-shrink-0 px-2 py-0.5 text-xs font-medium rounded-full ${
            darkMode
              ? 'bg-dark-bg-tertiary text-gray-400'
              : 'bg-light-bg-tertiary text-gray-500'
          }`}>
            {tasks.length}
          </span>
        </div>
        
        <div className="flex items-center gap-1">
          {/* Edit button */}
          <button
            onClick={onEdit}
            className={`p-1.5 rounded-lg transition-all duration-200 ${
              darkMode
                ? 'text-gray-500 hover:text-accent-secondary hover:bg-dark-bg-tertiary'
                : 'text-gray-400 hover:text-accent-secondary hover:bg-light-bg-tertiary'
            }`}
            aria-label="Editar coluna"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 15.232l-4.464-4.488m2.016-2.016l4.488-4.464m0 2a1.5 1.5 0 102.832 2.832l-4.488 4.464m-2.016 2.016l-4.464 4.488a1.5 1.5 0 01-2.832 0l-4.464-4.488a1.5 1.5 0 010-2.832l4.464-4.488a1.5 1.5 0 012.832 0z" />
            </svg>
          </button>
          
          {/* Delete button */}
          <button
            onClick={onDelete}
            className={`p-1.5 rounded-lg transition-all duration-200 ${
              darkMode
                ? 'text-gray-500 hover:text-priority-high hover:bg-dark-bg-tertiary'
                : 'text-gray-400 hover:text-priority-high hover:bg-light-bg-tertiary'
            }`}
            aria-label="Excluir coluna"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Tasks container */}
      <div
        ref={setDroppableRef}
        className={`flex-1 p-3 overflow-y-auto space-y-3 min-h-[200px] ${
          darkMode ? 'bg-dark-bg-secondary' : 'bg-light-bg-secondary'
        }`}
        style={{ borderRadius: '0 0 12px 12px' }}
      >
        <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={() => onEditTask(task)}
                onDelete={() => onDeleteTask(task.id)}
                darkMode={darkMode}
              />
            ))
          ) : (
            <div className={`flex items-center justify-center py-8 ${
              darkMode ? 'text-gray-600' : 'text-gray-400'
            }`}>
              <p className="text-sm">Nenhuma tarefa</p>
            </div>
          )}
        </SortableContext>
      </div>

      {/* Add task button */}
      <button
        onClick={onAddTask}
        className={`flex items-center justify-center gap-2 p-3 transition-all duration-200 rounded-b-xl ${
          darkMode
            ? 'text-gray-500 hover:text-accent-primary hover:bg-dark-bg-tertiary border-dark-border'
            : 'text-gray-400 hover:text-accent-primary hover:bg-light-bg-tertiary border-light-border'
        } border-t`}
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        <span className="text-sm font-medium">Adicionar Tarefa</span>
      </button>
    </div>
  )
}

export default Column