import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { Column } from '../components/board/Column';
import { TaskModal } from '../components/task/TaskModal';
import { TaskCard } from '../components/board/TaskCard';
import {
  ArrowLeft,
  Plus,
  MoreVertical,
  Layout,
  TrendingUp,
  GripVertical,
  Edit
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

export const BoardView = () => {
  const { boardId } = useParams();
  const navigate = useNavigate();

  const [board, setBoard] = useState(null);
  const [columns, setColumns] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isColumnModalOpen, setIsColumnModalOpen] = useState(false);
  const [isEditColumnModalOpen, setIsEditColumnModalOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(null);
  const [defaultColumnId, setDefaultColumnId] = useState(null);
  const [editingColumn, setEditingColumn] = useState(null);

  const [newColumnName, setNewColumnName] = useState('');
  const [newColumnDescription, setNewColumnDescription] = useState('');
  const [submittingColumn, setSubmittingColumn] = useState(false);

  // 3-dot column menu
  const [openColumnMenuId, setOpenColumnMenuId] = useState(null);
  const columnMenuRef = useRef(null);

  // Drag and drop state
  const [draggedColumnId, setDraggedColumnId] = useState(null);
  const [dragOverColumnId, setDragOverColumnId] = useState(null);

  // Close column menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (columnMenuRef.current && !columnMenuRef.current.contains(e.target)) {
        setOpenColumnMenuId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Default column names (created automatically with every board)
  const DEFAULT_COLUMN_NAMES = ['to do', 'in progress', 'completed'];
  const CUSTOM_COLUMN_LIMIT = 2;
  const MAX_TASKS_PER_COLUMN = 10;

  const isDefaultColumn = (name) =>
    DEFAULT_COLUMN_NAMES.some(d => name.toLowerCase().includes(d));

  // Returns solid Tailwind color tokens — safe & always resolve
  const getColumnTheme = (columnName) => {
    const name = columnName.toLowerCase();
    if (name.includes('to do') || name.includes('todo') || name.includes('backlog')) {
      return {
        headerBg: 'bg-orange-50',
        accentBar: 'bg-orange-400',
        border: 'border-orange-200',
        badgeBg: 'bg-orange-100',
        badgeText: 'text-orange-700',
        progressBar: 'bg-orange-400',
        emptyIcon: 'text-orange-400',
        addBtn: 'hover:text-orange-600',
      };
    } else if (name.includes('progress') || name.includes('doing')) {
      return {
        headerBg: 'bg-blue-50',
        accentBar: 'bg-blue-500',
        border: 'border-blue-200',
        badgeBg: 'bg-blue-100',
        badgeText: 'text-blue-700',
        progressBar: 'bg-blue-500',
        emptyIcon: 'text-blue-400',
        addBtn: 'hover:text-blue-600',
      };
    } else if (name.includes('done') || name.includes('completed') || name.includes('finished')) {
      return {
        headerBg: 'bg-emerald-50',
        accentBar: 'bg-emerald-500',
        border: 'border-emerald-200',
        badgeBg: 'bg-emerald-100',
        badgeText: 'text-emerald-700',
        progressBar: 'bg-emerald-500',
        emptyIcon: 'text-emerald-400',
        addBtn: 'hover:text-emerald-600',
      };
    } else if (name.includes('review') || name.includes('testing') || name.includes('qa')) {
      return {
        headerBg: 'bg-purple-50',
        accentBar: 'bg-purple-500',
        border: 'border-purple-200',
        badgeBg: 'bg-purple-100',
        badgeText: 'text-purple-700',
        progressBar: 'bg-purple-500',
        emptyIcon: 'text-purple-400',
        addBtn: 'hover:text-purple-600',
      };
    } else {
      // Custom columns — brand theme
      return {
        headerBg: 'bg-brand-50',
        accentBar: 'bg-brand-400',
        border: 'border-brand-200',
        badgeBg: 'bg-brand-100',
        badgeText: 'text-brand-700',
        progressBar: 'bg-brand-400',
        emptyIcon: 'text-brand-400',
        addBtn: 'hover:text-brand-600',
      };
    }
  };

  useEffect(() => {
    fetchBoardData();
  }, [boardId]);

  const fetchBoardData = async () => {
    setLoading(true);
    try {
      const response = await API.get(`/boards/${boardId}`);
      const { board: boardData, columns: columnsData } = response.data.data;

      setBoard(boardData);
      setColumns(columnsData);

      const allTasks = columnsData.flatMap(col => col.tasks || []);
      setTasks(allTasks);
    } catch (error) {
      console.error('Failed to fetch board data', error);
      navigate('/boards');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenCreateTask = (columnId) => {
    if (columnId) {
      const columnTasks = tasks.filter(t => t.column_id === columnId);
      if (columnTasks.length >= MAX_TASKS_PER_COLUMN) {
        alert(`This column has reached the maximum of ${MAX_TASKS_PER_COLUMN} tasks. Remove some tasks to add more.`);
        return;
      }
    }
    setActiveTask(null);
    setDefaultColumnId(columnId || (columns.length > 0 ? columns[0].id : null));
    setIsTaskModalOpen(true);
  };

  const handleOpenEditTask = (task) => {
    setActiveTask(task);
    setIsTaskModalOpen(true);
  };

  const getStatusMove = (isStartingComplete, isEndingComplete, currentColumnId) => {
    if (!isStartingComplete && isEndingComplete) {
      const completedCol = columns.find(c => c.name.toLowerCase().includes('done') || c.name.toLowerCase().includes('completed'));
      if (completedCol && currentColumnId !== completedCol.id) {
        return completedCol.id;
      }
    } else if (isStartingComplete && !isEndingComplete) {
      const todoCol = columns.find(c => c.name.toLowerCase().includes('todo') || c.name.toLowerCase().includes('to do')) || columns[0];
      if (todoCol && currentColumnId !== todoCol.id) {
        return todoCol.id;
      }
    }
    return null;
  };

  const handleSaveTask = async (formData) => {
    try {
      if (activeTask) {
        const targetColumnId = getStatusMove(activeTask.is_completed, formData.is_completed, activeTask.column_id);
        const updateData = { ...formData, board_id: boardId };

        // Remove resources from updateData if they exist (they are handled elsewhere or only for creation)
        if (updateData.resources) delete updateData.resources;

        if (targetColumnId) {
          updateData.column_id = targetColumnId;
        }

        await API.put(`/tasks/${activeTask.id}`, updateData);
      } else {
        const { resources, ...taskData } = formData;
        const colId = taskData.column_id || defaultColumnId;
        const columnTasks = tasks.filter(t => t.column_id === parseInt(colId, 10));
        const nextPosition = columnTasks.length > 0
          ? Math.max(...columnTasks.map(t => t.position)) + 1
          : 1;

        const response = await API.post('/tasks', {
          ...taskData,
          column_id: colId,
          board_id: boardId,
          position: nextPosition
        });

        // ── Batch Resource Creation ──────────────────────────────────────────
        // If the user added resources during creation, attach them now
        if (resources && resources.length > 0 && response.data.success) {
          const taskId = response.data.data.id;
          await Promise.all(
            resources.map(res => API.post(`/tasks/${taskId}/resources`, res))
          );
        }
        // ──────────────────────────────────────────────────────────────────
      }
      setIsTaskModalOpen(false);
      fetchBoardData();
    } catch (error) {
      console.error('Failed to save task', error);
    }
  };

  const handleToggleComplete = async (task) => {
    try {
      const newStatus = !task.is_completed;
      const targetColumnId = getStatusMove(task.is_completed, newStatus, task.column_id);

      const updateData = {
        is_completed: newStatus,
        board_id: boardId
      };

      if (targetColumnId) {
        updateData.column_id = targetColumnId;
      }

      await API.put(`/tasks/${task.id}`, updateData);
      fetchBoardData();
    } catch (error) {
      console.error('Failed to toggle completion', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await API.delete(`/tasks/${taskId}`);
      setIsTaskModalOpen(false);
      fetchBoardData();
    } catch (error) {
      console.error('Failed to delete task', error);
    }
  };

  const handleAddColumn = async (e) => {
    e.preventDefault();
    if (!newColumnName.trim()) return;

    setSubmittingColumn(true);
    try {
      await API.post(`/boards/${boardId}/columns`, {
        name: newColumnName,
        description: newColumnDescription
      });
      setNewColumnName('');
      setNewColumnDescription('');
      setIsColumnModalOpen(false);
      fetchBoardData();
    } catch (error) {
      console.error('Failed to create column', error);
    } finally {
      setSubmittingColumn(false);
    }
  };

  // Delete a column with confirmation guard
  const handleDeleteColumn = async (columnId, columnName) => {
    setOpenColumnMenuId(null);
    const taskCount = tasks.filter(t => t.column_id === columnId).length;
    const confirmMsg = taskCount > 0
      ? `Delete "${columnName}" and its ${taskCount} task${taskCount > 1 ? 's' : ''}? This cannot be undone.`
      : `Delete the "${columnName}" column? This cannot be undone.`;
    if (!window.confirm(confirmMsg)) return;
    try {
      await API.delete(`/columns/${columnId}`);
      fetchBoardData();
    } catch (error) {
      console.error('Failed to delete column', error);
    }
  };

  // Edit column - open modal for custom columns
  const handleEditColumn = (column) => {
    setEditingColumn(column);
    setNewColumnName(column.name);
    setNewColumnDescription(column.description || '');
    setIsEditColumnModalOpen(true);
    setOpenColumnMenuId(null);
  };

  // Save edited column
  const handleSaveColumnEdit = async (e) => {
    e.preventDefault();
    if (!newColumnName.trim()) return;

    setSubmittingColumn(true);
    try {
      await API.put(`/columns/${editingColumn.id}`, {
        name: newColumnName,
        description: newColumnDescription
      });
      setIsEditColumnModalOpen(false);
      setEditingColumn(null);
      setNewColumnName('');
      setNewColumnDescription('');
      fetchBoardData();
    } catch (error) {
      console.error('Failed to update column', error);
    } finally {
      setSubmittingColumn(false);
    }
  };

  // Drag and drop handlers for reordering columns
  const handleDragStart = (columnId) => {
    setDraggedColumnId(columnId);
  };

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    if (draggedColumnId && draggedColumnId !== columnId) {
      setDragOverColumnId(columnId);
    }
  };

  const handleDragLeave = () => {
    setDragOverColumnId(null);
  };

  const handleDrop = async (e, targetColumnId) => {
    e.preventDefault();
    setDragOverColumnId(null);

    if (!draggedColumnId || draggedColumnId === targetColumnId) return;

    const draggedIndex = columns.findIndex(c => c.id === draggedColumnId);
    const targetIndex = columns.findIndex(c => c.id === targetColumnId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    // Create new columns array with reordered columns
    const newColumns = [...columns];
    const [draggedColumn] = newColumns.splice(draggedIndex, 1);
    newColumns.splice(targetIndex, 0, draggedColumn);

    // Update local state immediately for smooth UI
    setColumns(newColumns);

    // Update positions on backend
    try {
      const updatePromises = newColumns.map((col, index) =>
        API.put(`/columns/${col.id}`, { position: index + 1 })
      );
      await Promise.all(updatePromises);
    } catch (error) {
      console.error('Failed to update column positions', error);
      // Revert to original order on error
      fetchBoardData();
    } finally {
      setDraggedColumnId(null);
    }
  };

  const handleDragEnd = () => {
    setDraggedColumnId(null);
    setDragOverColumnId(null);
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-cream/20 via-white to-sunset/10">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-coral/20 border-t-coral rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <Layout className="text-coral" size={24} />
        </div>
      </div>
    </div>
  );

  const completedTasks = tasks.filter(task => task.is_completed).length;
  const totalTasks = tasks.length;
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-cream/10 via-white to-sunset/5">

      {/* ── Minimal Navbar ──────────────────────────────────────────────── */}
      <header className="flex-shrink-0 bg-white border-b border-brand-100 shadow-sm px-4 py-3">
        <div className="flex items-center justify-between gap-4">


          {/* Left: back + board identity */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => navigate('/boards')}
              className="flex-shrink-0 p-2 text-brand-400 hover:bg-coral/10 hover:text-coral rounded-lg transition-all duration-200"
              title="Back to boards"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="w-px h-5 bg-brand-100 flex-shrink-0" />
            <div className="w-8 h-8 bg-gradient-to-br from-coral to-rose rounded-xl flex items-center justify-center flex-shrink-0 shadow-md shadow-coral/30">
              <Layout className="text-white" size={16} />
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-bold text-brand-900 truncate leading-tight">
                {board?.name}
              </h1>
              {board?.description && (
                <p className="text-xs text-brand-500 truncate">{board.description}</p>
              )}
            </div>
          </div>

          {/* Right: stats chip + Add Task + avatar */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Compact progress chip */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-coral/10 rounded-full border border-coral/20">
              <TrendingUp size={13} className="text-coral" />
              <span className="text-xs font-semibold text-brand-700">
                {completedTasks}/{totalTasks} done
              </span>
              <div className="w-16 h-1.5 bg-coral/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-coral to-rose rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-coral">{progressPercentage}%</span>
            </div>

            <button
              onClick={() => handleOpenCreateTask()}
              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-coral to-rose text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-coral/30 hover:opacity-90 transition-all duration-200 shadow-sm"
            >
              <Plus size={15} />
              Add Task
            </button>

            {/* User avatar placeholder */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-coral to-rose flex items-center justify-center flex-shrink-0 shadow-md shadow-coral/30">
              <span className="text-white text-xs font-bold">U</span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Board Body ──────────────────────────────────────────────────── */}
      <div className="flex-1 overflow-x-auto p-4 md:p-6">
        <div className="flex gap-4 h-full min-w-min pb-4 items-start">

          {columns.map(column => {
            const theme = getColumnTheme(column.name);
            const columnTasks = tasks.filter(t => t.column_id === column.id);
            const completedCount = columnTasks.filter(t => t.is_completed).length;
            const progressPct = columnTasks.length > 0
              ? Math.round((completedCount / columnTasks.length) * 100)
              : 0;
            const isCustom = !isDefaultColumn(column.name);
            const isDragging = draggedColumnId === column.id;
            const isDragOver = dragOverColumnId === column.id;
            const isColumnFull = columnTasks.length >= MAX_TASKS_PER_COLUMN;

            return (
              <div
                key={column.id}
                draggable={true}
                onDragStart={() => handleDragStart(column.id)}
                onDragOver={(e) => handleDragOver(e, column.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, column.id)}
                onDragEnd={handleDragEnd}
                className={`flex-shrink-0 w-[300px] flex flex-col bg-white rounded-2xl border ${theme.border} shadow-md hover:shadow-lg transition-all duration-200 cursor-grab hover:cursor-grab ${isDragging ? 'opacity-50' : ''} ${isDragOver && draggedColumnId ? 'ring-2 ring-coral border-coral' : ''}`}
                style={{ maxHeight: 'calc(100vh - 180px)' }}
              >
                {/* Colored accent bar at top */}
                <div className={`h-1.5 rounded-t-2xl ${theme.accentBar}`} />

                {/* Column Header */}
                <div className={`${theme.headerBg} px-3 pt-3 pb-2.5`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="flex-shrink-0 text-brand-300 hover:text-brand-600 cursor-grab active:cursor-grabbing">
                        <GripVertical size={14} />
                      </div>
                      <h3 className="font-bold text-brand-800 text-sm truncate">
                        {column.name}
                      </h3>
                      {!isDefaultColumn(column.name) && (
                        <span className="text-[10px] font-semibold uppercase tracking-wide text-brand-500 bg-brand-50 border border-brand-200 px-1.5 py-0.5 rounded-full flex-shrink-0">
                          custom
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${theme.badgeBg} ${theme.badgeText}`}>
                        {columnTasks.length}/{MAX_TASKS_PER_COLUMN}
                      </span>
                      <button
                        onClick={() => handleOpenCreateTask(column.id)}
                        disabled={isColumnFull}
                        className={`p-1.5 rounded-lg transition-all duration-200 ${
                          isColumnFull 
                            ? 'text-brand-200 cursor-not-allowed opacity-50' 
                            : `text-brand-300 ${theme.addBtn} hover:bg-white`
                        }`}
                        title={isColumnFull ? `Maximum ${MAX_TASKS_PER_COLUMN} tasks reached` : "Add task"}
                      >
                        <Plus size={15} />
                      </button>
                      {/* 3-dot column menu - only for custom columns */}
                      {!isDefaultColumn(column.name) && (
                        <div className="relative" ref={openColumnMenuId === column.id ? columnMenuRef : null}>
                          <button
                            onClick={() => setOpenColumnMenuId(openColumnMenuId === column.id ? null : column.id)}
                            className="p-1.5 text-brand-300 hover:text-brand-600 hover:bg-white rounded-lg transition-all duration-200"
                            title="Column options"
                          >
                            <MoreVertical size={14} />
                          </button>
                          {openColumnMenuId === column.id && (
                            <div className="absolute right-0 top-8 z-50 bg-white border border-brand-100 rounded-xl shadow-xl py-1 min-w-[160px]">
                              <button
                                onClick={() => handleEditColumn(column)}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-blue-600 hover:bg-blue-50 transition-colors"
                              >
                                <Edit size={14} />
                                Edit column
                              </button>
                              <button
                                onClick={() => handleDeleteColumn(column.id, column.name)}
                                className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <span className="text-base leading-none">🗑</span>
                                Delete column
                              </button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Mini progress bar */}
                  {columnTasks.length > 0 && (
                    <div className="mt-2.5">
                      <div className="flex justify-between text-[10px] text-brand-500 mb-1">
                        <span>{completedCount}/{columnTasks.length} done</span>
                        <span className="font-semibold">{progressPct}%</span>
                      </div>
                      <div className="h-1 bg-brand-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${theme.progressBar}`}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Task list — scrolls vertically inside column */}
                <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2 min-h-0">
                  {columnTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <div className={`w-10 h-10 rounded-xl ${theme.badgeBg} flex items-center justify-center mb-3`}>
                        <Plus className={theme.badgeText} size={18} />
                      </div>
                      <p className="text-xs text-brand-400 mb-3">No tasks yet</p>
                      <button
                        onClick={() => handleOpenCreateTask(column.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${theme.badgeBg} ${theme.badgeText} border-current hover:opacity-80`}
                      >
                        <Plus size={12} />
                        Add Task
                      </button>
                    </div>
                  ) : (
                    columnTasks.map(task => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        onEdit={() => handleOpenEditTask(task)}
                        onDelete={handleDeleteTask}
                        onToggleComplete={handleToggleComplete}
                      />
                    ))
                  )}
                </div>

                {/* Add task — pinned to column bottom */}
                <div className="px-3 pb-3 pt-1 border-t border-brand-100">
                  <button
                    onClick={() => handleOpenCreateTask(column.id)}
                    disabled={isColumnFull}
                    className={`w-full py-1.5 flex items-center justify-center gap-1.5 text-xs font-medium border border-dashed rounded-lg transition-all duration-200 ${
                      isColumnFull
                        ? 'text-brand-200 border-brand-150 bg-brand-50/50 cursor-not-allowed opacity-60'
                        : `text-brand-400 border-brand-200 hover:bg-brand-50 ${theme.addBtn} hover:border-brand-300`
                    }`}
                    title={isColumnFull ? `Maximum ${MAX_TASKS_PER_COLUMN} tasks reached` : "Add task"}
                  >
                    <Plus size={12} /> Add task
                  </button>
                </div>
              </div>
            );
          })}

          {/* ── Add Column ──────────────────────────────────────────────── */}
          {(() => {
            const customCount = columns.filter(c => !isDefaultColumn(c.name)).length;
            const atLimit = customCount >= CUSTOM_COLUMN_LIMIT;
            return (
              <div className="flex-shrink-0 w-[300px] flex flex-col items-center gap-2">
                <button
                  onClick={() => !atLimit && setIsColumnModalOpen(true)}
                  disabled={atLimit}
                  className={`w-full py-8 flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-2xl transition-all duration-200 ${atLimit
                    ? 'border-brand-100 bg-brand-50/20 text-brand-200 cursor-not-allowed'
                    : 'border-brand-200 bg-white text-brand-400 hover:border-coral/40 hover:text-coral hover:bg-coral/5 cursor-pointer'
                    }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 border-dashed ${atLimit ? 'border-brand-100' : 'border-coral/20'
                    }`}>
                    <Plus size={20} className={atLimit ? 'text-brand-200' : 'text-coral/40'} />
                  </div>
                  <span className="text-sm font-semibold">
                    {atLimit ? 'Column limit reached' : 'Add New Column'}
                  </span>
                </button>
                <p className={`text-center text-xs px-2 ${atLimit ? 'text-rose font-medium' : 'text-brand-400'}`}>
                  {atLimit
                    ? `Max ${CUSTOM_COLUMN_LIMIT} custom columns reached. Remove one to add another.`
                    : `You can only add up to ${CUSTOM_COLUMN_LIMIT} custom columns.`
                  }
                </p>
              </div>
            );
          })()}

        </div>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        task={activeTask}
        columns={columns}
        defaultColumnId={defaultColumnId}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />

      {/* Column Modal */}
      <Modal
        isOpen={isColumnModalOpen}
        onClose={() => setIsColumnModalOpen(false)}
        title="Add New Column"
      >
        <form onSubmit={handleAddColumn} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-brand-700 mb-3">Column Name</label>
            <input
              type="text"
              placeholder="e.g., In Review"
              className="w-full px-4 py-3.5 border-2 border-brand-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-coral/10 focus:border-coral/50 transition-all duration-300 bg-white text-brand-800"
              value={newColumnName}
              onChange={(e) => setNewColumnName(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-700 mb-3">Description</label>
            <textarea
              placeholder="What kind of tasks go here?"
              className="w-full px-4 py-3.5 border-2 border-brand-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-coral/10 focus:border-coral/50 transition-all duration-300 min-h-[100px] resize-none bg-white text-brand-800"
              value={newColumnDescription}
              onChange={(e) => setNewColumnDescription(e.target.value)}
            />
          </div>
          <div className="flex gap-3 pt-4 border-t border-brand-100">
            <Button type="submit" className="flex-1" loading={submittingColumn}>
              Create Column
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => setIsColumnModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Column Modal */}
      <Modal
        isOpen={isEditColumnModalOpen}
        onClose={() => {
          setIsEditColumnModalOpen(false);
          setEditingColumn(null);
          setNewColumnName('');
          setNewColumnDescription('');
        }}
        title="Edit Column"
      >
        <form onSubmit={handleSaveColumnEdit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-brand-700 mb-3">Column Name</label>
            <input
              type="text"
              placeholder="Column name"
              className="w-full px-4 py-3.5 border-2 border-brand-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-coral/10 focus:border-coral/50 transition-all duration-300 bg-white text-brand-800"
              value={newColumnName}
              onChange={(e) => setNewColumnName(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-brand-700 mb-3">Description</label>
            <textarea
              placeholder="Describe this column..."
              className="w-full px-4 py-3.5 border-2 border-brand-100 rounded-xl focus:outline-none focus:ring-4 focus:ring-coral/10 focus:border-coral/50 transition-all duration-300 min-h-[100px] resize-none bg-white text-brand-800"
              value={newColumnDescription}
              onChange={(e) => setNewColumnDescription(e.target.value)}
            />
          </div>
          <div className="flex gap-3 pt-4 border-t border-brand-100">
            <Button type="submit" className="flex-1" loading={submittingColumn}>
              Save Changes
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="flex-1"
              onClick={() => {
                setIsEditColumnModalOpen(false);
                setEditingColumn(null);
                setNewColumnName('');
                setNewColumnDescription('');
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};