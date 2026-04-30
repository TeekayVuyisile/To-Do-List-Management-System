import React, { useState } from 'react';
import { useTodos } from '../../context/TodoContext';

const CreateTask = ({ todoListId, onSuccess, onCancel }) => {
  const { createTask, currentTodo, loading } = useTodos();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadlineDate: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Task title is required';
    }

    if (formData.deadlineDate) {
      const selectedDate = new Date(formData.deadlineDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.deadlineDate = 'Deadline cannot be in the past';
      } else if (currentTodo?.deadlineDate && selectedDate > new Date(currentTodo.deadlineDate)) {
        newErrors.deadlineDate = `Task deadline cannot exceed todo list deadline (${new Date(currentTodo.deadlineDate).toLocaleDateString()})`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      // Prepare data for backend - convert empty strings to undefined
      const dataToSend = {
        title: formData.title,
        description: formData.description || undefined,
        deadlineDate: formData.deadlineDate ? formData.deadlineDate : undefined
      };
      
      await createTask(todoListId, dataToSend);
      setFormData({ title: '', description: '', deadlineDate: '' });
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  return (
    <div className="card border-primary">
      <div className="card-header bg-primary text-white">
        <h6 className="mb-0">
          <i className="bi bi-plus-circle me-2"></i>
          Add New Task
        </h6>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="taskTitle" className="form-label">Task Title *</label>
            <input
              type="text"
              className={`form-control ${errors.title ? 'is-invalid' : ''}`}
              id="taskTitle"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter task title..."
              disabled={loading}
            />
            {errors.title && (
              <div className="invalid-feedback">{errors.title}</div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="taskDescription" className="form-label">Description</label>
            <textarea
              className="form-control"
              id="taskDescription"
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter task description (optional)..."
              disabled={loading}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="taskDeadline" className="form-label">Deadline</label>
            <input
              type="date"
              className={`form-control ${errors.deadlineDate ? 'is-invalid' : ''}`}
              id="taskDeadline"
              name="deadlineDate"
              value={formData.deadlineDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              disabled={loading}
            />
            {errors.deadlineDate && (
              <div className="invalid-feedback">{errors.deadlineDate}</div>
            )}
            <div className="form-text text-muted small">
              {currentTodo?.deadlineDate && (
                <span className="d-block mb-1">
                  Todo List Deadline: <strong>{new Date(currentTodo.deadlineDate).toLocaleDateString()}</strong>
                </span>
              )}
              Set a deadline for this task (optional).
            </div>
          </div>

          <div className="d-flex gap-2">
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Adding...
                </>
              ) : (
                <>
                  <i className="bi bi-plus-circle me-2"></i>
                  Add Task
                </>
              )}
            </button>
            <button 
              type="button" 
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
