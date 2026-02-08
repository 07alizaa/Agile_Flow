import { MoreVertical, Plus } from 'lucide-react';
import { TaskCard } from './TaskCard';

export const Column = ({ column, tasks, onAddTask, onEditTask, onDeleteTask, onToggleComplete }) => {

  return (
    <div className="w-80 flex-shrink-0 flex flex-col bg-slate-100 rounded-lg p-3">
      <div className="flex items-center justify-between mb-3 px-2">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-bold text-slate-900">{column.name}</h3>
          <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-full shadow-sm">
            {tasks.length}
          </span>
        </div>
      </div>

      {column.description && (
        <p className="px-2 mb-3 text-xs text-slate-500 leading-relaxed italic">
          {column.description}
        </p>
      )}


      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={() => onEditTask(task)}
            onDelete={() => onDeleteTask(task.id)}
            onToggleComplete={onToggleComplete}
          />

        ))}

        {tasks.length === 0 && (
          <div className="py-8 text-center text-sm text-slate-400">
            No tasks yet
          </div>
        )}
      </div>

      <button
        onClick={() => onAddTask(column.id)}
        className="mt-3 w-full py-2 flex items-center justify-center gap-2 text-sm text-slate-600 hover:bg-white rounded-md transition-colors border border-dashed border-slate-300 hover:border-indigo-300 hover:text-indigo-600"
      >
        <Plus size={16} />
        <span>Add Task</span>
      </button>
    </div>
  );
};
