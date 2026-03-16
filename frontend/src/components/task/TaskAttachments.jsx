import { useState, useEffect, useCallback } from 'react';
import {
  Paperclip,
  Trash2,
  ExternalLink,
  Plus,
  Loader2
} from 'lucide-react';
import {
  getAttachments,
  addAttachment,
  deleteAttachment,
} from '../../services/attachmentService';

/**
 * TaskAttachments
 * ----------------
 * Renders the "Learning Resources" panel inside the Task Modal.
 * Uses strictly Tailwind CSS for styling as per requirements.
 *
 * Props:
 *   taskId {string|number} – ID of the parent task
 */
export const TaskAttachments = ({ taskId }) => {
  const [attachments, setAttachments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchAttachments = useCallback(async () => {
    if (!taskId) return;
    setLoading(true);
    setError('');
    try {
      const data = await getAttachments(taskId);
      setAttachments(Array.isArray(data) ? data : []);
    } catch {
      setError('Failed to load learning resources.');
    } finally {
      setLoading(false);
    }
  }, [taskId]);

  useEffect(() => {
    fetchAttachments();
  }, [fetchAttachments]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    setSubmitting(true);
    try {
      await addAttachment(taskId, {
        title: title.trim() || url.trim(),
        url: url.trim(),
        resource_type: 'link', // Defaulting to link as per prompt requirements
      });
      setTitle('');
      setUrl('');
      setError('');
      await fetchAttachments();
    } catch {
      setError('Failed to add resource. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteAttachment(id);
      setAttachments((prev) => prev.filter((a) => a.id !== id));
    } catch {
      setError('Failed to delete resource.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mt-8 pt-6 border-t border-brand-100">
      <div className="flex items-center gap-2 mb-4">
        <Paperclip className="w-4 h-4 text-brand-400" />
        <h3 className="text-sm font-semibold text-brand-900">Learning Resources</h3>
      </div>

      {/* Attachments List */}
      <div className="bg-cream rounded-xl p-4 border border-brand-200 space-y-2 mb-4 shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center py-4 text-brand-400 gap-2">
            <Loader2 className="w-4 h-4 animate-spin text-coral" />
            <span className="text-sm">Loading resources...</span>
          </div>
        ) : error && <p className="text-xs text-rose py-2 px-1 font-medium">{error}</p>}

        {!loading && attachments.length === 0 && !error && (
          <p className="text-xs text-brand-400 py-3 text-center italic">No attachments yet.</p>
        )}

        {!loading &&
          attachments.map((attachment) => (
            <div
              key={attachment.id}
              className="flex items-center justify-between p-2 rounded-lg bg-white border border-brand-100/50 hover:border-coral/20 hover:shadow-sm transition-all group"
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center flex-shrink-0 group-hover:bg-coral/5 transition-colors">
                  <ExternalLink className="w-4 h-4 text-brand-400 group-hover:text-coral transition-colors" />
                </div>
                <div className="min-w-0">
                  <a
                    href={attachment.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-brand-800 hover:text-coral truncate block"
                  >
                    {attachment.title}
                  </a>
                  <p className="text-[10px] text-brand-400 truncate mt-0.5">{attachment.url}</p>
                </div>
              </div>

              <button
                onClick={() => handleDelete(attachment.id)}
                disabled={deletingId === attachment.id}
                className={`p-2 rounded-lg text-brand-200 hover:text-rose hover:bg-rose/5 transition-all
                  ${deletingId === attachment.id ? 'opacity-50 cursor-not-allowed' : ''}
                `}
                title="Remove resource"
              >
                {deletingId === attachment.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          ))}
      </div>

      {/* Add Attachment Form */}
      <form onSubmit={handleAdd} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <input
              type="text"
              placeholder="Resource name (e.g. Documentation)"
              className="w-full px-3 py-2 text-sm border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400 transition-all bg-white text-brand-800 placeholder:text-brand-300"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <input
              type="url"
              placeholder="URL (https://...)"
              className="w-full px-3 py-2 text-sm border border-brand-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-brand-400 transition-all bg-white text-brand-800 placeholder:text-brand-300"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className={`w-full py-2.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold transition-all shadow-sm flex items-center justify-center gap-2
            ${submitting ? 'opacity-50 cursor-not-allowed' : ''}
          `}
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Add Resource</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
