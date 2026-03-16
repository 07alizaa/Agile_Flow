import { Modal } from '../ui/Modal';
import { TaskForm } from './TaskForm';
import { TaskAttachments } from './TaskAttachments';

/**
 * TaskModal
 * ----------
 * Wraps TaskForm (create / edit) and, when an existing task is open,
 * appends the TaskAttachments panel below the form inside the same modal.
 *
 * Props:
 *   isOpen          {boolean}
 *   onClose         {() => void}
 *   task            {Object|null}   – null when creating a new task
 *   columns         {Array}
 *   defaultColumnId {string|number}
 *   onSave          {(data) => void}
 *   onDelete        {(id) => void}
 */
export const TaskModal = ({
  isOpen,
  onClose,
  task,
  columns,
  defaultColumnId,
  onSave,
  onDelete,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={task ? 'Edit Task' : 'Create Task'}
      size="lg"
    >
      {/* ── Task form (create / edit) ── */}
      <TaskForm
        initialData={task}
        columns={columns}
        defaultColumnId={defaultColumnId}
        onSubmit={onSave}
        onCancel={onClose}
        onDelete={onDelete}
      />

      {/*
        ── Attachments panel ──
        Only shown when editing an existing task (task.id exists).
        Creating a new task first — then attachments can be added on re-open.
      */}
      {task?.id && <TaskAttachments taskId={task.id} />}
    </Modal>
  );
};
