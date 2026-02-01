import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTodos } from '../../context/TodoContext';

const CreateTodo = () => {
  const navigate = useNavigate();
  const { createTodo, loading, error } = useTodos();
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
  console.log('Form submitted with data:', formData);
  
  // Prepare data for backend - convert empty strings to undefined
  const dataToSend = {
    title: formData.title,
    description: formData.description || undefined,
    deadlineDate: formData.deadlineDate ? formData.deadlineDate : undefined
  };
  
  console.log('Data being sent to backend:', dataToSend);
  
  try {
    console.log('Calling createTodo function...');
    const newTodo = await createTodo(dataToSend);
    console.log('CreateTodo component - todo created:', newTodo);
    
    if (newTodo && newTodo.id) {
      console.log('Navigating to todo:', newTodo.id);
      navigate(`/todos/${newTodo.id}`);
    } else {
      console.error('Todo created but no ID returned. NewTodo:', newTodo);
      navigate('/todos');
    }
  } catch (error) {
    console.error('CreateTodo component - error:', error);
    
    if (error.response?.data?.errors) {
      console.error('VALIDATION ERRORS DETAILS:');
      error.response.data.errors.forEach(err => {
        console.error(`Field: ${err.path}, Error: ${err.msg}, Value: ${err.value}`);
      });
    }
  }
};
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h4 className="mb-0">
                <i className="bi bi-plus-circle me-2"></i>
                Create New Todo List
              </h4>
            </div>
            <div className="card-body p-4">
              {/* Show error from context */}
              {error && (
                <div className="alert alert-danger" role="alert">
                  <strong>Error:</strong> {error}
                </div>
              )}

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
                    placeholder="Enter a title for your todo list..."
                    disabled={loading}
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
                    placeholder="Describe what this todo list is about (optional)..."
                    disabled={loading}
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
                    disabled={loading}
                  />
                  {errors.deadlineDate && (
                    <div className="invalid-feedback">{errors.deadlineDate}</div>
                  )}
                  <div className="form-text">
                    Set an overall deadline for this todo list (optional). You can also set individual deadlines for each task.
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-lg flex-fill"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Creating...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-plus-circle me-2"></i>
                        Create Todo List
                      </>
                    )}
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary btn-lg"
                    onClick={() => navigate('/todos')}
                    disabled={loading}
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

export default CreateTodo;