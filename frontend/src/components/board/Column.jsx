import { Plus } from 'lucide-react';
import { TaskCard } from './TaskCard';

// Fixed-width Trello-style column. Width is controlled here (w-72 = 288px)
// so the board container scrolls horizontally instead of columns stretching.
export const Column = ({ column, tasks, onAddTask, onEditTask, onDeleteTask, onToggleComplete }) => {
  return (
    <div
      className="
        w-72 flex-shrink-0 flex flex-col
        bg-slate-100/80 backdrop-blur-sm
        rounded-xl border border-slate-200
        max-h-full
      "
    >
      {/* Column Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-slate-200">
        <div className="flex items-center gap-2 min-w-0">
          <h3 className="text-sm font-bold text-slate-800 truncate">{column.name}</h3>
          <span className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-1.5 py-0.5 rounded-full flex-shrink-0">
            {tasks.length}
          </span>
        </div>
      </div>

      {/* Optional description */}
      {column.description && (
        <p className="px-3 pt-2 text-xs text-slate-500 leading-relaxed italic">
          {column.description}
        </p>
      )}

      {/* Tasks — scrollable, takes remaining height */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 min-h-0">
        {tasks.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400 select-none">
            No tasks yet
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={() => onEditTask(task)}
              onDelete={onDeleteTask}
              onToggleComplete={onToggleComplete}
            />
          ))
        )}
      </div>

      {/* Add Task button pinned to bottom */}
      <div className="p-2 border-t border-slate-200">
        <button
          onClick={() => onAddTask(column.id)}
          className="
            w-full py-1.5 flex items-center justify-center gap-1.5
            text-xs text-slate-500 font-medium
            hover:bg-white hover:text-indigo-600
            rounded-lg border border-dashed border-slate-300 hover:border-indigo-300
            transition-all duration-200
          "
        >
          <Plus size={13} />
          Add Task
        </button>
      </div>
    </div>
  );
};
