import { CheckCircle2, Circle, MessageSquare, User } from 'lucide-react';

export const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const handleToggle = (e) => {
    e.stopPropagation();
    onToggleComplete(task);
  };

  return (
    <div
      onClick={onEdit}
      className="bg-white p-3 rounded-md border border-slate-200 hover:border-indigo-300 hover:shadow-sm transition-all duration-200 cursor-pointer group"
    >
      <div className="flex items-start gap-2 mb-2">
        <button
          onClick={handleToggle}
          className={`mt-0.5 transition-colors ${task.is_completed ? "text-green-600" : "text-slate-300 hover:text-indigo-400"}`}
        >
          {task.is_completed ? <CheckCircle2 size={16} /> : <Circle size={16} />}
        </button>
        <h4 className={`flex-1 text-sm font-medium leading-snug transition-all ${task.is_completed ? "text-slate-400 line-through" : "text-slate-900"}`}>
          {task.title}
        </h4>
      </div>


      {task.description && (
        <p className="text-xs text-slate-500 line-clamp-2 mb-3 pl-6">
          {task.description}
        </p>
      )}

      <div className="flex items-center justify-between pl-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <MessageSquare size={12} />
            <span>0</span>
          </div>
        </div>

        <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center">
          <User size={12} className="text-slate-500" />
        </div>
      </div>
    </div>
  );
};
