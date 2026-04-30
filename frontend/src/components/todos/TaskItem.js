import React, { useState } from 'react';
import { useTodos } from '../../context/TodoContext';

const TaskItem = ({ task }) => {
  const { toggleTaskCompletion, updateTask, deleteTask, currentTodo } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: task.title,
    description: task.description || '',
    deadlineDate: task.deadlineDate ? new Date(task.deadlineDate).toISOString().split('T')[0] : ''
  });
  const [errors, setErrors] = useState({});

  const handleToggleComplete = async () => {
    try {
      await toggleTaskCompletion(task.id, !task.isCompleted);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
    setEditForm({
      title: task.title,
      description: task.description || '',
      deadlineDate: task.deadlineDate ? new Date(task.deadlineDate).toISOString().split('T')[0] : ''
    });
    setErrors({});
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setErrors({});
  };

  const validateEditForm = () => {
    const newErrors = {};

    if (!editForm.title.trim()) {
      newErrors.title = 'Task title is required';
    }

    if (editForm.deadlineDate) {
      const selectedDate = new Date(editForm.deadlineDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.deadlineDate = 'Deadline cannot be in the past';
      } else if (currentTodo?.deadlineDate && selectedDate > new Date(currentTodo.deadlineDate)) {
        newErrors.deadlineDate = `Cannot exceed todo list deadline (${new Date(currentTodo.deadlineDate).toLocaleDateString()})`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!validateEditForm()) return;

    try {
      await updateTask(task.id, {
        ...editForm,
        description: editForm.description || null,
        deadlineDate: editForm.deadlineDate || null
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await deleteTask(task.id);
      } catch (error) {
        console.error('Failed to delete task:', error);
      }
    }
  };

  const isOverdue = task.deadlineDate && new Date(task.deadlineDate) < new Date() && !task.isCompleted;

  if (isEditing) {
    return (
      <div className="card mb-3 border-primary shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSaveEdit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Task Title</label>
              <input
                type="text"
                className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                required
              />
              {errors.title && <div className="invalid-feedback">{errors.title}</div>}
            </div>
            
            <div className="mb-3">
              <label className="form-label fw-bold">Description (Optional)</label>
              <textarea
                className="form-control"
                rows="2"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label fw-bold">Deadline (Optional)</label>
              <input
                type="date"
                className={`form-control ${errors.deadlineDate ? 'is-invalid' : ''}`}
                value={editForm.deadlineDate}
                onChange={(e) => setEditForm({ ...editForm, deadlineDate: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
              />
              {errors.deadlineDate && <div className="invalid-feedback">{errors.deadlineDate}</div>}
              {currentTodo?.deadlineDate && (
                <small className="text-muted d-block mt-1">
                  Todo Deadline: {new Date(currentTodo.deadlineDate).toLocaleDateString()}
                </small>
              )}
            </div>
            
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary btn-sm px-3">
                <i className="bi bi-save me-1"></i> Save Changes
              </button>
              <button type="button" className="btn btn-outline-secondary btn-sm" onClick={handleCancelEdit}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={`card mb-3 shadow-sm ${task.isCompleted ? 'border-success' : task.isFailed ? 'border-danger' : 'border-warning'}`}>
      <div className="card-body">
        <div className="d-flex align-items-start">
          <div className="flex-shrink-0 me-3">
            <input
              type="checkbox"
              className="form-check-input mt-1"
              checked={task.isCompleted}
              onChange={handleToggleComplete}
              style={{ width: '1.25em', height: '1.25em', cursor: 'pointer' }}
            />
          </div>
          
          <div className="flex-grow-1">
            <div className="d-flex justify-content-between align-items-start">
              <h6 className={`mb-1 fw-bold ${task.isCompleted ? 'text-decoration-line-through text-muted' : ''}`}>
                {task.title}
              </h6>
              
              <div className="dropdown">
                <button 
                  className="btn btn-sm btn-link text-secondary p-0"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  <i className="bi bi-three-dots-vertical fs-5"></i>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow">
                  <li>
                    <button className="dropdown-item" onClick={handleEdit}>
                      <i className="bi bi-pencil me-2"></i>Edit Task
                    </button>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleDelete}>
                      <i className="bi bi-trash me-2"></i>Delete Task
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            
            {task.description && (
              <p className="text-muted small mb-2">{task.description}</p>
            )}
            
            <div className="d-flex flex-wrap gap-3 align-items-center mt-2">
              <div className="d-flex gap-2">
                {task.isCompleted ? (
                  <span className="badge bg-success-subtle text-success border border-success">
                    <i className="bi bi-check-circle me-1"></i>Completed
                  </span>
                ) : task.isFailed ? (
                  <span className="badge bg-danger-subtle text-danger border border-danger">
                    <i className="bi bi-exclamation-circle me-1"></i>Failed
                  </span>
                ) : (
                  <span className="badge bg-warning-subtle text-warning border border-warning">
                    <i className="bi bi-hourglass-split me-1"></i>In Progress
                  </span>
                )}
                
                {!task.isCompleted && !task.isFailed && isOverdue && (
                  <span className="badge bg-danger animate-pulse">
                    <i className="bi bi-clock me-1"></i>Overdue
                  </span>
                )}
              </div>
              
              {task.deadlineDate && (
                <small className={`${isOverdue ? 'text-danger fw-bold' : 'text-muted'}`}>
                  <i className="bi bi-calendar-event me-1"></i>
                  Due: {new Date(task.deadlineDate).toLocaleDateString()}
                </small>
              )}
              
              <small className="text-muted">
                <i className="bi bi-plus-square me-1"></i>
                Added: {new Date(task.createdAt).toLocaleDateString()}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
