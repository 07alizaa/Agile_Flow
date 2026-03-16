import { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { Link, X, Plus } from 'lucide-react';

export const TaskForm = ({ initialData, columns = [], defaultColumnId, onSubmit, onCancel, onDelete }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    column_id: '',
    is_completed: false,
    priority: 'medium',
  });

  // Learning Resources state (for task creation)
  const [resources, setResources] = useState([]);
  const [resourceTitle, setResourceTitle] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');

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
        column_id: defaultColumnId || columns[0].id,
      }));
    }
  }, [initialData, columns, defaultColumnId]);

  const set = (field) => (e) =>
    setFormData(prev => ({ ...prev, [field]: e.target.value }));

  const handleAddResource = (e) => {
    e.preventDefault();
    if (!resourceUrl.trim()) return;

    setResources(prev => [
      ...prev,
      {
        title: resourceTitle.trim() || resourceUrl.trim(),
        url: resourceUrl.trim(),
        resource_type: 'link'
      }
    ]);
    setResourceTitle('');
    setResourceUrl('');
  };

  const handleRemoveResource = (index) => {
    setResources(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass resources alongside form data
    onSubmit({ ...formData, resources });
  };

  const inputCls =
    'w-full px-3 py-2 text-sm border border-brand-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400 transition-all bg-white text-brand-700';

  const labelCls = 'block text-xs font-semibold text-brand-700 uppercase tracking-wide mb-1.5';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Title */}
      <div>
        <label className={labelCls}>
          Task Title <span className="text-coral">*</span>
        </label>
        <input
          type="text"
          placeholder="e.g. Design login screen"
          className={inputCls}
          value={formData.title}
          onChange={set('title')}
          required
          autoFocus
        />
      </div>

      {/* Description */}
      <div>
        <label className={labelCls}>
          Description
        </label>
        <textarea
          className={`${inputCls} min-h-[80px] resize-none`}
          placeholder="Add more details..."
          value={formData.description}
          onChange={set('description')}
        />
      </div>

      {/* Learning Resources (Only for creation) */}
      {!initialData && (
        <div className="bg-cream rounded-xl p-4 border border-brand-200 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-brand-700 font-semibold text-sm">Learning Resources</h4>
            <span className="text-[10px] text-brand-500 font-bold uppercase tracking-wider">
              {resources.length} Added
            </span>
          </div>

          {/* Resource List */}
          {resources.length > 0 && (
            <div className="space-y-2 mb-3">
              {resources.map((res, index) => (
                <div key={index} className="bg-white border border-brand-100 rounded-lg px-3 py-2 text-brand-700 flex justify-between items-center group">
                  <div className="flex items-center gap-2 min-w-0">
                    <Link size={14} className="text-brand-400 flex-shrink-0" />
                    <span className="text-sm truncate font-medium">{res.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveResource(index)}
                    className="text-coral hover:text-burgundy p-1 rounded-md transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Add Resource Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Resource Name"
              className={inputCls}
              value={resourceTitle}
              onChange={(e) => setResourceTitle(e.target.value)}
            />
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://..."
                className={inputCls}
                value={resourceUrl}
                onChange={(e) => setResourceUrl(e.target.value)}
              />
              <button
                type="button"
                onClick={handleAddResource}
                className="bg-brand-500 hover:bg-brand-600 text-white p-2 rounded-lg transition-all flex-shrink-0 flex items-center justify-center min-w-[40px]"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Column + Priority side by side */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>
            Column
          </label>
          <select
            className={inputCls}
            value={formData.column_id}
            onChange={set('column_id')}
            required
          >
            {columns.map(col => (
              <option key={col.id} value={col.id}>{col.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls}>
            Priority
          </label>
          <select
            className={inputCls}
            value={formData.priority}
            onChange={set('priority')}
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
        </div>
      </div>

      {/* Completion checkbox */}
      <label className="flex items-center gap-2 cursor-pointer w-fit group">
        <input
          type="checkbox"
          className="w-4 h-4 rounded border-brand-300 text-brand-500 focus:ring-brand-400"
          checked={formData.is_completed}
          onChange={(e) => setFormData(prev => ({ ...prev, is_completed: e.target.checked }))}
        />
        <span className="text-sm text-brand-700 group-hover:text-brand-900 transition-colors">Mark as completed</span>
      </label>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t border-brand-100">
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
            className="px-3 py-2 text-sm text-coral hover:bg-rose/5 rounded-lg transition-colors border border-transparent hover:border-coral/20 font-semibold"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
};
