import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { Column } from '../components/board/Column';
import { TaskModal } from '../components/task/TaskModal';
import {
  ArrowLeft,
  Plus,
  Settings,
  Filter,
  Share2,
  Users,
  MoreHorizontal,
  Sparkles,
  Layout,
  Target,
  Clock,
  TrendingUp,
  CheckCircle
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
  const [activeTask, setActiveTask] = useState(null);
  const [defaultColumnId, setDefaultColumnId] = useState(null);

  const [newColumnName, setNewColumnName] = useState('');
  const [newColumnDescription, setNewColumnDescription] = useState('');
  const [submittingColumn, setSubmittingColumn] = useState(false);

  // Column color configurations based on name/content
  const getColumnColor = (columnName) => {
    const name = columnName.toLowerCase();
    if (name.includes('to do') || name.includes('todo') || name.includes('backlog')) {
      return {
        gradient: 'from-sunset/20 to-coral/20',
        border: 'border-sunset/30',
        accent: 'bg-gradient-to-br from-sunset to-coral',
        iconColor: 'text-sunset',
        headerBg: 'bg-gradient-to-r from-sunset/10 to-coral/10',
        taskCountBg: 'bg-sunset/20',
        taskCountColor: 'text-sunset'
      };
    } else if (name.includes('progress') || name.includes('doing') || name.includes('in progress')) {
      return {
        gradient: 'from-coral/20 to-rose/20',
        border: 'border-coral/30',
        accent: 'bg-gradient-to-br from-coral to-rose',
        iconColor: 'text-coral',
        headerBg: 'bg-gradient-to-r from-coral/10 to-rose/10',
        taskCountBg: 'bg-coral/20',
        taskCountColor: 'text-coral'
      };
    } else if (name.includes('review') || name.includes('testing') || name.includes('qa')) {
      return {
        gradient: 'from-rose/20 to-burgundy/20',
        border: 'border-rose/30',
        accent: 'bg-gradient-to-br from-rose to-burgundy',
        iconColor: 'text-rose',
        headerBg: 'bg-gradient-to-r from-rose/10 to-burgundy/10',
        taskCountBg: 'bg-rose/20',
        taskCountColor: 'text-rose'
      };
    } else if (name.includes('done') || name.includes('completed') || name.includes('finished')) {
      return {
        gradient: 'from-emerald-400/20 to-emerald-500/20',
        border: 'border-emerald-400/30',
        accent: 'bg-gradient-to-br from-emerald-400 to-emerald-500',
        iconColor: 'text-emerald-500',
        headerBg: 'bg-gradient-to-r from-emerald-400/10 to-emerald-500/10',
        taskCountBg: 'bg-emerald-400/20',
        taskCountColor: 'text-emerald-500'
      };
    } else {
      return {
        gradient: 'from-slate-200/20 to-slate-300/20',
        border: 'border-slate-300',
        accent: 'bg-gradient-to-br from-slate-400 to-slate-500',
        iconColor: 'text-slate-500',
        headerBg: 'bg-gradient-to-r from-slate-100 to-slate-200',
        taskCountBg: 'bg-slate-200',
        taskCountColor: 'text-slate-600'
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
        if (targetColumnId) {
          updateData.column_id = targetColumnId;
        }

        await API.put(`/tasks/${activeTask.id}`, updateData);
      } else {
        const colId = formData.column_id || defaultColumnId;
        const columnTasks = tasks.filter(t => t.column_id === parseInt(colId, 10));
        const nextPosition = columnTasks.length > 0
          ? Math.max(...columnTasks.map(t => t.position)) + 1
          : 1;

        await API.post('/tasks', {
          ...formData,
          column_id: colId,
          board_id: boardId,
          position: nextPosition
        });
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
      {/* Board Header */}
      <div className="bg-white/90 backdrop-blur-sm border-b border-slate-200/50 px-6 py-4">
        <div className="max-w-full mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Left side */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/boards')}
                className="p-2.5 text-slate-600 hover:bg-cream/50 rounded-xl transition-all duration-300 hover:text-coral hover:shadow-lg"
              >
                <ArrowLeft size={20} />
              </button>
              
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-br from-coral to-rose rounded-2xl flex items-center justify-center shadow-lg shadow-coral/30">
                    <Layout className="text-white" size={24} />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-br from-sunset to-coral rounded-full border-2 border-white flex items-center justify-center">
                    <TrendingUp className="text-white" size={10} />
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    {board?.name}
                  </h1>
                  {board?.description && (
                    <p className="text-sm text-slate-600 mt-1 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-coral"></span>
                      {board.description}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Board Stats */}
            <div className="flex items-center gap-4">
              <div className="hidden md:flex items-center gap-3">
                <div className="text-center px-4 py-2 bg-gradient-to-r from-coral/10 to-rose/10 rounded-xl border border-coral/20 backdrop-blur-sm">
                  <div className="text-lg font-bold text-slate-900">{totalTasks}</div>
                  <div className="text-xs text-slate-600">Total Tasks</div>
                </div>
                <div className="text-center px-4 py-2 bg-gradient-to-r from-sunset/10 to-coral/10 rounded-xl border border-sunset/20 backdrop-blur-sm">
                  <div className="text-lg font-bold text-slate-900">{completedTasks}</div>
                  <div className="text-xs text-slate-600">Completed</div>
                </div>
                <div className="text-center px-4 py-2 bg-gradient-to-r from-rose/10 to-burgundy/10 rounded-xl border border-rose/20 backdrop-blur-sm">
                  <div className="text-lg font-bold text-slate-900">{progressPercentage}%</div>
                  <div className="text-xs text-slate-600">Progress</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button className="p-2.5 text-slate-600 hover:bg-cream/50 rounded-xl transition-all duration-300 hover:text-coral hover:shadow-lg">
                  <Filter size={20} />
                </button>
                <button className="p-2.5 text-slate-600 hover:bg-cream/50 rounded-xl transition-all duration-300 hover:text-coral hover:shadow-lg">
                  <Share2 size={20} />
                </button>
                <button className="p-2.5 text-slate-600 hover:bg-cream/50 rounded-xl transition-all duration-300 hover:text-coral hover:shadow-lg">
                  <Users size={20} />
                </button>
                <div className="w-px h-6 bg-slate-200 mx-1" />
                <Button 
                  onClick={() => handleOpenCreateTask()} 
                  className="flex items-center gap-2 shadow-lg hover:shadow-xl hover:shadow-coral/30 transition-all duration-300"
                >
                  <Plus size={18} />
                  <span>Add Task</span>
                </Button>
                <button className="p-2.5 text-slate-600 hover:bg-cream/50 rounded-xl transition-all duration-300 hover:text-coral hover:shadow-lg">
                  <Settings size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 md:mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium text-slate-700 flex items-center gap-2">
                <TrendingUp className="text-coral" size={16} />
                Board Progress
              </span>
              <span className="text-sm font-semibold bg-gradient-to-r from-coral to-rose bg-clip-text text-transparent">
                {progressPercentage}%
              </span>
            </div>
            <div className="h-2 bg-cream rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-coral to-rose rounded-full transition-all duration-500 shadow-lg shadow-coral/20"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Board Body - Full Height Columns */}
      <div className="flex-1 overflow-x-auto p-4 md:p-6">
        <div className="flex gap-4 md:gap-6 h-full min-w-min pb-4">
          {columns.map(column => {
            const colors = getColumnColor(column.name);
            const columnTasks = tasks.filter(t => t.column_id === column.id);
            const completedColumnTasks = columnTasks.filter(t => t.is_completed).length;
            
            return (
              <div 
                key={column.id} 
                className="flex-shrink-0 w-80 md:w-96 flex flex-col h-full"
              >
                {/* Column Header */}
                <div className={`${colors.headerBg} backdrop-blur-sm rounded-t-2xl border ${colors.border} p-4`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${colors.accent}`}></div>
                      <h3 className="font-bold text-slate-900">{column.name}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${colors.taskCountBg} ${colors.taskCountColor}`}>
                        {columnTasks.length} tasks
                      </span>
                      <button
                        onClick={() => handleOpenCreateTask(column.id)}
                        className="p-1.5 text-slate-500 hover:text-coral hover:bg-white/50 rounded-lg transition-all duration-300"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Column Progress */}
                  {columnTasks.length > 0 && (
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                        <span>Progress</span>
                        <span className="font-medium">{Math.round((completedColumnTasks / columnTasks.length) * 100)}%</span>
                      </div>
                      <div className="h-1.5 bg-white/50 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${colors.accent}`}
                          style={{ width: `${(completedColumnTasks / columnTasks.length) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Column Tasks */}
                <div className={`flex-1 overflow-y-auto ${colors.gradient} border-x ${colors.border} rounded-b-2xl p-4`}>
                  <div className="space-y-3 h-full">
                    {columnTasks.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-32 text-center">
                        <div className="w-12 h-12 bg-gradient-to-br from-white to-white/50 rounded-xl flex items-center justify-center mb-3 shadow-inner">
                          <Plus className="text-slate-400" size={24} />
                        </div>
                        <p className="text-sm text-slate-500 mb-2">No tasks yet</p>
                        <button
                          onClick={() => handleOpenCreateTask(column.id)}
                          className="text-sm text-coral hover:text-rose font-medium transition-colors"
                        >
                          + Add first task
                        </button>
                      </div>
                    ) : (
                      columnTasks.map(task => (
                        <div key={task.id} className="relative group">
                          <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-0 group-hover:h-4 transition-all duration-300 bg-gradient-to-b from-coral to-rose rounded-full opacity-0 group-hover:opacity-100"></div>
                          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-slate-200/50 hover:border-coral/30 hover:shadow-lg transition-all duration-300 cursor-pointer group">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-medium text-slate-900 group-hover:text-coral transition-colors">
                                {task.title}
                              </h4>
                              <button
                                onClick={() => handleOpenEditTask(task)}
                                className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-coral transition-all duration-300"
                              >
                                <MoreHorizontal size={16} />
                              </button>
                            </div>
                            {task.description && (
                              <p className="text-sm text-slate-600 mb-3 line-clamp-2">
                                {task.description}
                              </p>
                            )}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                {task.is_completed ? (
                                  <CheckCircle className="text-emerald-500" size={16} />
                                ) : (
                                  <div className="w-3 h-3 border-2 border-slate-300 rounded-full"></div>
                                )}
                                <span className="text-xs text-slate-500">
                                  {task.due_date ? new Date(task.due_date).toLocaleDateString() : 'No due date'}
                                </span>
                              </div>
                              <button
                                onClick={() => handleToggleComplete(task)}
                                className={`text-xs font-medium px-3 py-1 rounded-full transition-all duration-300 ${
                                  task.is_completed
                                    ? 'bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/20'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                              >
                                {task.is_completed ? 'Completed' : 'Mark Complete'}
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Add Column Button */}
          <div className="flex-shrink-0 w-80 md:w-96 h-full">
            <button
              onClick={() => setIsColumnModalOpen(true)}
              className="h-full w-full flex flex-col items-center justify-center gap-3 border-3 border-dashed border-slate-300 rounded-2xl text-slate-500 hover:border-coral/50 hover:text-coral hover:bg-cream/30 transition-all duration-300 bg-white/50 backdrop-blur-sm group"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-coral/20 to-rose/20 rounded-2xl flex items-center justify-center border-2 border-dashed border-coral/30 group-hover:border-coral/50 group-hover:from-coral/30 group-hover:to-rose/30 transition-all duration-300">
                <Plus className="text-coral group-hover:scale-110 transition-transform duration-300" size={28} />
              </div>
              <span className="text-lg font-medium">Add New Column</span>
              <p className="text-sm text-slate-500 group-hover:text-slate-600 max-w-xs text-center px-4">
                Create a new workflow stage for your board
              </p>
            </button>
          </div>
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
            <label className="block text-sm font-semibold text-slate-700 mb-3">Column Name</label>
            <input
              type="text"
              placeholder="e.g., In Review"
              className="w-full px-4 py-3.5 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-coral/20 focus:border-coral transition-all duration-300"
              value={newColumnName}
              onChange={(e) => setNewColumnName(e.target.value)}
              required
              autoFocus
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">Description</label>
            <textarea
              placeholder="What kind of tasks go here?"
              className="w-full px-4 py-3.5 border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-coral/20 focus:border-coral transition-all duration-300 min-h-[100px] resize-none"
              value={newColumnDescription}
              onChange={(e) => setNewColumnDescription(e.target.value)}
            />
          </div>
          <div className="flex gap-3 pt-4 border-t border-slate-200">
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
    </div>
  );
};