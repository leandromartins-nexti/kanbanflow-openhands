import { useState, useEffect, useCallback } from 'react'
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable'
import Header from './components/Header'
import Column from './components/Column'
import TaskCard from './components/TaskCard'
import ColumnModal from './components/ColumnModal'
import TaskModal from './components/TaskModal'
import ConfirmModal from './components/ConfirmModal'
import { useLocalStorage } from './hooks/useLocalStorage'
import { v4 as uuidv4 } from 'uuid'

const DEFAULT_COLUMNS = [
  { id: 'column-1', title: 'A Fazer', order: 0 },
  { id: 'column-2', title: 'Em Andamento', order: 1 },
  { id: 'column-3', title: 'Concluído', order: 2 },
]

const DEFAULT_TASKS = [
  {
    id: 'task-1',
    columnId: 'column-1',
    title: 'Bem-vindo ao KanbanFlow!',
    description: 'Arraste este cartão para movê-lo entre colunas.',
    priority: 'medium',
    dueDate: '',
    order: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-2',
    columnId: 'column-1',
    title: 'Criar nova tarefa',
    description: 'Clique no botão + para adicionar uma nova tarefa.',
    priority: 'high',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    order: 1,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'task-3',
    columnId: 'column-2',
    title: 'Explorar funcionalidades',
    description: 'Teste o modo escuro, arraste tarefas e edite colunas.',
    priority: 'low',
    dueDate: '',
    order: 0,
    createdAt: new Date().toISOString(),
  },
]

function App() {
  const [columns, setColumns] = useLocalStorage('kanban-columns', DEFAULT_COLUMNS)
  const [tasks, setTasks] = useLocalStorage('kanban-tasks', DEFAULT_TASKS)
  const [darkMode, setDarkMode] = useLocalStorage('kanban-darkMode', true)
  
  const [activeId, setActiveId] = useState(null)
  const [activeType, setActiveType] = useState(null)
  
  // Modals
  const [columnModalOpen, setColumnModalOpen] = useState(false)
  const [editingColumn, setEditingColumn] = useState(null)
  
  const [taskModalOpen, setTaskModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [targetColumnId, setTargetColumnId] = useState(null)
  
  const [confirmModalOpen, setConfirmModalOpen] = useState(false)
  const [confirmAction, setConfirmAction] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  // Apply dark mode class
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  // Column operations
  const handleAddColumn = () => {
    setEditingColumn(null)
    setColumnModalOpen(true)
  }

  const handleEditColumn = (column) => {
    setEditingColumn(column)
    setColumnModalOpen(true)
  }

  const handleSaveColumn = (title) => {
    if (editingColumn) {
      setColumns(columns.map(col => 
        col.id === editingColumn.id ? { ...col, title } : col
      ))
    } else {
      const newColumn = {
        id: uuidv4(),
        title,
        order: columns.length,
      }
      setColumns([...columns, newColumn])
    }
    setColumnModalOpen(false)
    setEditingColumn(null)
  }

  const handleDeleteColumn = (columnId) => {
    const columnTasks = tasks.filter(task => task.columnId === columnId)
    if (columnTasks.length > 0) {
      setConfirmAction({
        type: 'deleteColumn',
        columnId,
        taskCount: columnTasks.length,
      })
      setConfirmModalOpen(true)
    } else {
      setColumns(columns.filter(col => col.id !== columnId))
    }
  }

  const confirmDeleteColumn = () => {
    if (confirmAction?.type === 'deleteColumn') {
      setTasks(tasks.filter(task => task.columnId !== confirmAction.columnId))
      setColumns(columns.filter(col => col.id !== confirmAction.columnId))
    }
    setConfirmModalOpen(false)
    setConfirmAction(null)
  }

  // Task operations
  const handleAddTask = (columnId) => {
    setEditingTask(null)
    setTargetColumnId(columnId)
    setTaskModalOpen(true)
  }

  const handleEditTask = (task) => {
    setEditingTask(task)
    setTargetColumnId(task.columnId)
    setTaskModalOpen(true)
  }

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      setTasks(tasks.map(task =>
        task.id === editingTask.id
          ? { ...task, ...taskData }
          : task
      ))
    } else {
      const columnTasks = tasks.filter(task => task.columnId === targetColumnId)
      const newTask = {
        id: uuidv4(),
        columnId: targetColumnId,
        ...taskData,
        order: columnTasks.length,
        createdAt: new Date().toISOString(),
      }
      setTasks([...tasks, newTask])
    }
    setTaskModalOpen(false)
    setEditingTask(null)
    setTargetColumnId(null)
  }

  const handleDeleteTask = (taskId) => {
    setConfirmAction({
      type: 'deleteTask',
      taskId,
    })
    setConfirmModalOpen(true)
  }

  const confirmDeleteTask = () => {
    if (confirmAction?.type === 'deleteTask') {
      setTasks(tasks.filter(task => task.id !== confirmAction.taskId))
    }
    setConfirmModalOpen(false)
    setConfirmAction(null)
  }

  // Drag and drop handlers
  const handleDragStart = (event) => {
    const { active } = event
    const activeData = active.data.current
    
    if (activeData?.type === 'column') {
      setActiveId(active.id)
      setActiveType('column')
    } else if (activeData?.type === 'task') {
      setActiveId(active.id)
      setActiveType('task')
    }
  }

  const handleDragOver = (event) => {
    const { active, over } = event
    
    if (!over || activeType !== 'task') return
    
    const activeTask = tasks.find(task => task.id === active.id)
    const overData = over.data.current
    
    if (!activeTask) return
    
    let overColumnId
    
    if (overData?.type === 'column') {
      overColumnId = over.id
    } else if (overData?.type === 'task') {
      const overTask = tasks.find(task => task.id === over.id)
      overColumnId = overTask?.columnId
    }
    
    if (overColumnId && activeTask.columnId !== overColumnId) {
      setTasks(tasks.map(task =>
        task.id === active.id
          ? { ...task, columnId: overColumnId }
          : task
      ))
    }
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    
    setActiveId(null)
    setActiveType(null)
    
    if (!over) return
    
    const activeData = active.data.current
    
    // Column reordering
    if (activeData?.type === 'column' && active.id !== over.id) {
      const oldIndex = columns.findIndex(col => col.id === active.id)
      const newIndex = columns.findIndex(col => col.id === over.id)
      
      if (oldIndex !== -1 && newIndex !== -1) {
        setColumns(arrayMove(columns, oldIndex, newIndex).map((col, index) => ({
          ...col,
          order: index,
        })))
      }
      return
    }
    
    // Task reordering
    if (activeData?.type === 'task') {
      const activeTask = tasks.find(task => task.id === active.id)
      const overData = over.data.current
      
      if (!activeTask) return
      
      let overColumnId
      let overIndex
      
      if (overData?.type === 'column') {
        overColumnId = over.id
        const columnTasks = tasks.filter(task => task.columnId === overColumnId)
        overIndex = columnTasks.length
      } else if (overData?.type === 'task') {
        const overTask = tasks.find(task => task.id === over.id)
        if (overTask) {
          overColumnId = overTask.columnId
          overIndex = overTask.order
        }
      }
      
      if (overColumnId) {
        const columnTasks = tasks
          .filter(task => task.columnId === overColumnId)
          .sort((a, b) => a.order - b.order)
        
        const oldIndex = columnTasks.findIndex(task => task.id === active.id)
        
        if (oldIndex !== -1) {
          const newIndex = overData?.type === 'task'
            ? columnTasks.findIndex(task => task.id === over.id)
            : columnTasks.length
          
          if (newIndex !== -1 && oldIndex !== newIndex) {
            const reorderedTask = columnTasks[oldIndex]
            const newOrder = arrayMove(columnTasks, oldIndex, newIndex)
            
            setTasks(tasks.map(task => {
              const newOrderTask = newOrder.find(t => t.id === task.id)
              if (newOrderTask) {
                return { ...task, order: newOrder.indexOf(newOrderTask) }
              }
              return task
            }))
          }
        }
      }
    }
  }

  const getColumnTasks = useCallback((columnId) => {
    return tasks
      .filter(task => task.columnId === columnId)
      .sort((a, b) => a.order - b.order)
  }, [tasks])

  const activeTask = activeId ? tasks.find(task => task.id === activeId) : null
  const activeColumn = activeId ? columns.find(col => col.id === activeId) : null

  return (
    <div className={`min-h-screen theme-transition ${
      darkMode
        ? 'bg-dark-bg text-gray-100'
        : 'bg-light-bg text-gray-900'
    }`}>
      <Header
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
        onAddColumn={handleAddColumn}
      />
      
      <main className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 min-h-[calc(100vh-140px)] pb-4">
            <SortableContext
              items={columns.map(col => col.id)}
              strategy={horizontalListSortingStrategy}
            >
              {columns.map((column) => (
                <Column
                  key={column.id}
                  column={column}
                  tasks={getColumnTasks(column.id)}
                  onEdit={() => handleEditColumn(column)}
                  onDelete={() => handleDeleteColumn(column.id)}
                  onAddTask={() => handleAddTask(column.id)}
                  onEditTask={handleEditTask}
                  onDeleteTask={handleDeleteTask}
                  darkMode={darkMode}
                />
              ))}
            </SortableContext>
            
            {/* Add column button */}
            <button
              onClick={handleAddColumn}
              className={`flex-shrink-0 w-80 h-14 flex items-center justify-center gap-2 rounded-lg border-2 border-dashed transition-all duration-200 ${
                darkMode
                  ? 'border-dark-border text-gray-500 hover:border-accent-primary hover:text-accent-primary'
                  : 'border-light-border text-gray-400 hover:border-accent-primary hover:text-accent-primary'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="font-medium">Nova Coluna</span>
            </button>
          </div>
          
          <DragOverlay>
            {activeId && activeType === 'task' && activeTask && (
              <TaskCard
                task={activeTask}
                isDragging
                darkMode={darkMode}
              />
            )}
            {activeId && activeType === 'column' && activeColumn && (
              <div className={`w-80 p-3 rounded-lg shadow-card-drag animate-pulse-glow ${
                darkMode
                  ? 'bg-dark-bg-secondary border-dark-border'
                  : 'bg-light-bg-secondary border-light-border'
              } border-2`}>
                <h3 className="font-heading font-semibold text-base">{activeColumn.title}</h3>
              </div>
            )}
          </DragOverlay>
        </DndContext>
      </main>
      
      {/* Modals */}
      <ColumnModal
        isOpen={columnModalOpen}
        onClose={() => {
          setColumnModalOpen(false)
          setEditingColumn(null)
        }}
        onSave={handleSaveColumn}
        editingColumn={editingColumn}
        darkMode={darkMode}
      />
      
      <TaskModal
        isOpen={taskModalOpen}
        onClose={() => {
          setTaskModalOpen(false)
          setEditingTask(null)
          setTargetColumnId(null)
        }}
        onSave={handleSaveTask}
        editingTask={editingTask}
        darkMode={darkMode}
      />
      
      <ConfirmModal
        isOpen={confirmModalOpen}
        onClose={() => {
          setConfirmModalOpen(false)
          setConfirmAction(null)
        }}
        onConfirm={confirmAction?.type === 'deleteColumn' ? confirmDeleteColumn : confirmDeleteTask}
        title={confirmAction?.type === 'deleteColumn' ? 'Excluir Coluna' : 'Excluir Tarefa'}
        message={
          confirmAction?.type === 'deleteColumn'
            ? `Esta coluna contém ${confirmAction?.taskCount} tarefa(s). Deseja excluí-la mesmo assim?`
            : 'Tem certeza que deseja excluir esta tarefa?'
        }
        confirmText="Excluir"
        darkMode={darkMode}
      />
    </div>
  )
}

export default App