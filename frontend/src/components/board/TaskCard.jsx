import { CheckCircle2, Circle, Trash2, Paperclip } from 'lucide-react';

// Compact Trello-style task card — no due date, minimal padding
export const TaskCard = ({ task, onEdit, onDelete, onToggleComplete }) => {
  const handleToggle = (e) => {
    e.stopPropagation();
    onToggleComplete(task);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Delete this task?')) onDelete(task.id);
  };

  // Priority badge theme-safe mapping
  const priorityStyles = {
    high: 'bg-rose/10 text-rose',
    medium: 'bg-sunset/20 text-brand-700',
    low: 'bg-brand-50 text-brand-500',
  };

  const resourceCount = task.resources?.length || 0;

  return (
    <div
      onClick={onEdit}
      className="bg-white p-2.5 rounded-lg border border-brand-100 hover:border-coral/30 hover:shadow-md transition-all duration-200 cursor-pointer group"
    >
      {/* Title row */}
      <div className="flex items-start gap-2">
        {/* Completion toggle */}
        <button
          onClick={handleToggle}
          className={`mt-0.5 flex-shrink-0 transition-colors ${task.is_completed ? 'text-brand-500' : 'text-brand-200 hover:text-coral'
            }`}
          title={task.is_completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {task.is_completed ? <CheckCircle2 size={15} /> : <Circle size={15} />}
        </button>

        {/* Task title */}
        <span
          className={`flex-1 text-sm font-medium leading-snug ${task.is_completed ? 'text-brand-300 line-through' : 'text-brand-900'
            }`}
        >
          {task.title}
        </span>

        {/* Delete — only visible on hover */}
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 flex-shrink-0 text-brand-200 hover:text-rose transition-all duration-200"
          title="Delete task"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Description (clamped to 2 lines) */}
      {task.description && (
        <p className="text-xs text-brand-600 line-clamp-2 mt-1.5 pl-5 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* Footer: priority badge + attachment count */}
      <div className="mt-2.5 pl-5 flex items-center justify-between">
        {task.priority && (
          <span
            className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded-full ${priorityStyles[task.priority] ?? priorityStyles.medium
              }`}
          >
            {task.priority}
          </span>
        )}

        {/* Attachment count chip */}
        {resourceCount > 0 && (
          <div className="flex items-center gap-1 text-[10px] font-bold text-brand-400 bg-brand-50/50 px-1.5 py-0.5 rounded-md border border-brand-100/50">
            <Paperclip size={10} className="text-brand-300" />
            <span>{resourceCount}</span>
          </div>
        )}
      </div>
    </div>
  );
};
