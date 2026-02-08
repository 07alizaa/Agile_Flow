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
  MoreHorizontal
} from 'lucide-react';
import { Button } from '../components/ui/Button';

export const BoardView = () => {
  const { boardId } = useParams();
  const navigate = useNavigate();

  const [board, setBoard] = useState(null);
  const [columns, setColumns] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [activeTask, setActiveTask] = useState(null);
  const [defaultColumnId, setDefaultColumnId] = useState(null);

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

  const handleSaveTask = async (formData) => {
    try {
      if (activeTask) {
        await API.put(`/tasks/${activeTask.id}`, formData);
        if (formData.column_id !== activeTask.column_id) {
          await API.put(`/tasks/${activeTask.id}/move`, {
            column_id: formData.column_id,
            position: 1
          });
        }
      } else {
        await API.post(`/boards/${boardId}/tasks`, {
          ...formData,
          column_id: formData.column_id || defaultColumnId
        });
      }
      setIsTaskModalOpen(false);
      fetchBoardData();
    } catch (error) {
      console.error('Failed to save task', error);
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

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Board Header */}
      <div className="px-6 py-4 bg-white border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/boards')}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-slate-900">
              {board?.name}
            </h1>
            <p className="text-sm text-slate-500">{tasks.length} tasks</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-md">
            <Filter size={20} />
          </button>
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-md">
            <Share2 size={20} />
          </button>
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-md">
            <Users size={20} />
          </button>
          <div className="w-px h-6 bg-slate-200 mx-2" />
          <Button className="flex items-center gap-2" onClick={() => handleOpenCreateTask()}>
            <Plus size={18} />
            <span>Add Task</span>
          </Button>
          <button className="p-2 text-slate-600 hover:bg-slate-100 rounded-md">
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Board Body */}
      <div className="flex-1 overflow-x-auto p-6 bg-slate-50">
        <div className="flex gap-4 h-full items-start">
          {columns.map(column => (
            <Column
              key={column.id}
              column={column}
              tasks={tasks.filter(t => t.column_id === column.id)}
              onAddTask={handleOpenCreateTask}
              onEditTask={handleOpenEditTask}
              onDeleteTask={handleDeleteTask}
            />
          ))}

          {/* Add Column Button */}
          <button className="w-72 flex-shrink-0 h-12 flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 rounded-lg text-sm text-slate-500 hover:border-indigo-300 hover:text-indigo-600 transition-colors">
            <Plus size={18} />
            <span>Add Column</span>
          </button>
        </div>
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        task={activeTask}
        columns={columns}
        onSave={handleSaveTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
};
