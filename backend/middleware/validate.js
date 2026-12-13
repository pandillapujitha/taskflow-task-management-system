import { STATUSES, PRIORITIES } from '../models/Task.js';

const fail = (res, errors) => res.status(400).json({ success: false, message: errors.join(', '), errors });

export function validateId(req, res, next) {
  if (!/^[a-f\d]{24}$/i.test(req.params.id)) return fail(res, ['Invalid task id']);
  next();
}

const isRealDate = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

// isUpdate = true means every field is optional
export const validateTask = (isUpdate) => (req, res, next) => {
  const body = req.body || {};
  const data = {};
  const errors = [];
  const { title, description, status, priority, dueDate } = body;

  if (title !== undefined || !isUpdate) {
    if (typeof title !== 'string' || !title.trim()) errors.push('Title is required');
    else if (title.trim().length > 100) errors.push('Title must be 100 characters or fewer');
    else data.title = title.trim();
  }
  if (description !== undefined) {
    if (typeof description !== 'string' || description.length > 1000)
      errors.push('Description must be text of 1000 characters or fewer');
    else data.description = description.trim();
  }
  if (status !== undefined) {
    if (!STATUSES.includes(status)) errors.push(`Status must be one of: ${STATUSES.join(', ')}`);
    else data.status = status;
  }
  if (priority !== undefined) {
    if (!PRIORITIES.includes(priority)) errors.push(`Priority must be one of: ${PRIORITIES.join(', ')}`);
    else data.priority = priority;
  }
  if (dueDate !== undefined) {
    if (dueDate === null || dueDate === '') data.dueDate = null;
    else if (!isRealDate(dueDate)) errors.push('Due date must be a real date as YYYY-MM-DD');
    else data.dueDate = dueDate;
  }

  if (errors.length) return fail(res, errors);
  if (isUpdate && !Object.keys(data).length) return fail(res, ['No valid fields to update']);
  req.body = data;
  next();
};
