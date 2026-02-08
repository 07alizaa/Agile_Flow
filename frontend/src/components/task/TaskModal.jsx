import { Modal } from '../ui/Modal';
import { TaskForm } from './TaskForm';

export const TaskModal = ({ isOpen, onClose, task, columns, onSave, onDelete }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={task ? 'Edit Task' : 'Create Task'}
      size="lg"
    >
      <TaskForm
        initialData={task}
        columns={columns}
        onSubmit={onSave}
        onCancel={onClose}
        onDelete={onDelete}
      />
    </Modal>
  );
};
