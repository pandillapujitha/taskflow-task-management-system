import Task, { STATUSES, PRIORITIES } from '../models/Task.js';

const SORTS = ['newest', 'oldest', 'dueAsc', 'dueDesc'];
const missing = (res) => res.status(404).json({ success: false, message: 'Task not found' });

// GET /api/tasks?search=&status=&priority=&sort=
export async function getTasks(req, res) {
  const { search, status, priority, sort = 'newest' } = req.query;
  if ((status && !STATUSES.includes(status)) || (priority && !PRIORITIES.includes(priority)) || !SORTS.includes(sort)) {
    return res.status(400).json({ success: false, message: 'Invalid status, priority or sort value' });
  }

  const filter = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (typeof search === 'string' && search.trim()) {
    const safe = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    filter.title = { $regex: safe, $options: 'i' };
  }

  const tasks = await Task.find(filter).sort({ createdAt: sort === 'oldest' ? 1 : -1 });

  if (sort === 'dueAsc' || sort === 'dueDesc') {
    const direction = sort === 'dueAsc' ? 1 : -1;
    tasks.sort((a, b) => {
      if (!a.dueDate || !b.dueDate) return Boolean(b.dueDate) - Boolean(a.dueDate); // no date goes last
      return (a.dueDate - b.dueDate) * direction;
    });
  }
  res.json({ success: true, count: tasks.length, data: tasks });
}

// GET /api/tasks/stats
export async function getStats(req, res) {
  const groups = await Task.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
  const count = (status) => groups.find((g) => g._id === status)?.count || 0;
  const data = { pending: count('To Do'), inProgress: count('In Progress'), completed: count('Completed') };
  data.total = data.pending + data.inProgress + data.completed;
  res.json({ success: true, data });
}

export async function getTask(req, res) {
  const task = await Task.findById(req.params.id);
  if (!task) return missing(res);
  res.json({ success: true, data: task });
}

export async function createTask(req, res) {
  const task = await Task.create(req.body);
  res.status(201).json({ success: true, message: 'Task created', data: task });
}

export async function updateTask(req, res) {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!task) return missing(res);
  res.json({ success: true, message: 'Task updated', data: task });
}

export async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return missing(res);
  res.json({ success: true, message: 'Task deleted', data: task });
}
