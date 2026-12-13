import { formatDate } from '../constants.js';
import Modal from './Modal.jsx';

export default function TaskDetails({ task, onClose }) {
  return (
    <Modal title={task.title} onClose={onClose}>
      <p className="description">{task.description || 'No description.'}</p>
      <p><b>Status:</b> {task.status}</p>
      <p><b>Priority:</b> {task.priority}</p>
      <p><b>Due date:</b> {formatDate(task.dueDate)}</p>
      <p><b>Created:</b> {new Date(task.createdAt).toLocaleString()}</p>
      <p><b>Last updated:</b> {new Date(task.updatedAt).toLocaleString()}</p>
    </Modal>
  );
}
