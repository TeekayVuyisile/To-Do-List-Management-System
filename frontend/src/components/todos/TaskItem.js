import React, { useState } from 'react';
import { useTodos } from '../../context/TodoContext';

const TaskItem = ({ task }) => {
  const { toggleTaskCompletion, updateTask, deleteTask } = useTodos();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    title: task.title,
    description: task.description || '',
    deadlineDate: task.deadlineDate || ''
  });

  const handleToggleComplete = async () => {
    try {
      await toggleTaskCompletion(task.id, !task.isCompleted);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditForm({
      title: task.title,
      description: task.description || '',
      deadlineDate: task.deadlineDate || ''
    });
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      await updateTask(task.id, editForm);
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
      <div className="card mb-3 border-primary">
        <div className="card-body">
          <form onSubmit={handleSaveEdit}>
            <div className="mb-3">
              <label className="form-label">Task Title</label>
              <input
                type="text"
                className="form-control"
                value={editForm.title}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                required
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">Description (Optional)</label>
              <textarea
                className="form-control"
                rows="2"
                value={editForm.description}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label">Deadline (Optional)</label>
              <input
                type="date"
                className="form-control"
                value={editForm.deadlineDate}
                onChange={(e) => setEditForm({ ...editForm, deadlineDate: e.target.value })}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
            
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary btn-sm">
                Save
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleCancelEdit}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className={`card mb-3 ${task.isCompleted ? 'border-success' : task.isFailed ? 'border-danger' : 'border-warning'}`}>
      <div className="card-body">
        <div className="d-flex align-items-start">
          {/* Checkbox */}
          <div className="flex-shrink-0 me-3">
            <input
              type="checkbox"
              className="form-check-input mt-0"
              checked={task.isCompleted}
              onChange={handleToggleComplete}
              style={{ width: '1.2em', height: '1.2em' }}
            />
          </div>
          
          {/* Task Content */}
          <div className="flex-grow-1">
            <div className="d-flex justify-content-between align-items-start">
              <h6 className={`mb-1 ${task.isCompleted ? 'text-decoration-line-through text-muted' : ''}`}>
                {task.title}
              </h6>
              
              {/* Updated Dropdown */}
              <div className="dropdown dropstart" style={{ position: 'relative' }}>
                <button 
                  className="btn btn-sm btn-outline-secondary border-0"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="bi bi-three-dots"></i>
                </button>
                <ul className="dropdown-menu dropdown-menu-end" style={{ zIndex: 9999 }}>
                  <li>
                    <button className="dropdown-item" onClick={handleEdit}>
                      <i className="bi bi-pencil me-2"></i>Edit
                    </button>
                  </li>
                  <li>
                    <button className="dropdown-item text-danger" onClick={handleDelete}>
                      <i className="bi bi-trash me-2"></i>Delete
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            
            {task.description && (
              <p className="text-muted small mb-2">{task.description}</p>
            )}
            
            <div className="d-flex flex-wrap gap-2 align-items-center">
              {/* Status Badges */}
              {task.isCompleted && (
                <span className="badge bg-success">
                  <i className="bi bi-check-circle me-1"></i>Completed
                </span>
              )}
              {task.isFailed && (
                <span className="badge bg-danger">
                  <i className="bi bi-exclamation-circle me-1"></i>Failed
                </span>
              )}
              {!task.isCompleted && !task.isFailed && isOverdue && (
                <span className="badge bg-danger">
                  <i className="bi bi-clock me-1"></i>Overdue
                </span>
              )}
              
              {/* Deadline */}
              {task.deadlineDate && (
                <small className={`${isOverdue ? 'text-danger fw-bold' : 'text-muted'}`}>
                  <i className="bi bi-clock me-1"></i>
                  Due: {new Date(task.deadlineDate).toLocaleDateString()}
                </small>
              )}
              
              {/* Created Date */}
              <small className="text-muted">
                Created: {new Date(task.createdAt).toLocaleDateString()}
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;