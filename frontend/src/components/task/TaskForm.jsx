import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';

export const TaskForm = ({ initialData, columns = [], defaultColumnId, onSubmit, onCancel, onDelete }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    column_id: '',
    is_completed: false,
    priority: 'medium',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        column_id: initialData.column_id || '',
        is_completed: initialData.is_completed || false,
        priority: initialData.priority || 'medium',
      });
    } else if (columns.length > 0 && !formData.column_id) {
      setFormData(prev => ({
        ...prev,
        column_id: defaultColumnId || columns[0].id
      }));
    }
  }, [initialData, columns, defaultColumnId]);


  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Task Title</label>
        <input
          type="text"
          placeholder="Enter task title"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          required
          autoFocus
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
        <textarea
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px] resize-none"
          placeholder="Add a description..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Column</label>
          <select
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={formData.column_id}
            onChange={(e) => setFormData({ ...formData, column_id: e.target.value })}
            required
          >
            {columns.map(col => (
              <option key={col.id} value={col.id}>{col.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Priority</label>
          <select
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="completed"
          className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-500"
          checked={formData.is_completed}
          onChange={(e) => setFormData({ ...formData, is_completed: e.target.checked })}
        />
        <label htmlFor="completed" className="ml-2 text-sm font-medium text-slate-700">
          Mark as completed
        </label>
      </div>

      <div className="flex gap-3 pt-4 border-t border-slate-200">
        <Button type="submit" className="flex-1">
          {initialData?.id ? 'Save Changes' : 'Create Task'}
        </Button>
        <Button type="button" variant="secondary" className="flex-1" onClick={onCancel}>
          Cancel
        </Button>
        {initialData?.id && (
          <button
            type="button"
            onClick={() => onDelete(initialData.id)}
            className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
};
