import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTodos } from '../../context/TodoContext';
import LoadingSpinner from '../common/LoadingSpinner';

const EditTodo = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTodo, getTodoById, updateTodo, loading } = useTodos();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    deadlineDate: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) {
      getTodoById(id);
    }
  }, [id]);

  useEffect(() => {
    if (currentTodo) {
      setFormData({
        title: currentTodo.title,
        description: currentTodo.description || '',
        deadlineDate: currentTodo.deadlineDate || ''
      });
    }
  }, [currentTodo]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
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
      newErrors.title = 'Todo list title is required';
    }

    if (formData.deadlineDate && new Date(formData.deadlineDate) < new Date()) {
      newErrors.deadlineDate = 'Deadline cannot be in the past';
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
      await updateTodo(id, formData);
      navigate(`/todos/${id}`);
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  if (loading && !currentTodo) {
    return (
      <div className="container py-5">
        <div className="d-flex justify-content-center align-items-center min-vh-50">
          <LoadingSpinner text="Loading todo..." />
        </div>
      </div>
    );
  }

  if (!currentTodo) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">
          Todo list not found.
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow">
            <div className="card-header bg-warning text-dark">
              <h4 className="mb-0">
                <i className="bi bi-pencil me-2"></i>
                Edit Todo List
              </h4>
            </div>
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label htmlFor="title" className="form-label">Todo List Title *</label>
                  <input
                    type="text"
                    className={`form-control form-control-lg ${errors.title ? 'is-invalid' : ''}`}
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                  />
                  {errors.title && (
                    <div className="invalid-feedback">{errors.title}</div>
                  )}
                </div>

                <div className="mb-4">
                  <label htmlFor="description" className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    id="description"
                    name="description"
                    rows="4"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="deadlineDate" className="form-label">Overall Deadline</label>
                  <input
                    type="date"
                    className={`form-control ${errors.deadlineDate ? 'is-invalid' : ''}`}
                    id="deadlineDate"
                    name="deadlineDate"
                    value={formData.deadlineDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  {errors.deadlineDate && (
                    <div className="invalid-feedback">{errors.deadlineDate}</div>
                  )}
                </div>

                <div className="d-flex gap-3">
                  <button 
                    type="submit" 
                    className="btn btn-warning btn-lg flex-fill"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Updating...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        Update Todo List
                      </>
                    )}
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary btn-lg"
                    onClick={() => navigate(`/todos/${id}`)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTodo;