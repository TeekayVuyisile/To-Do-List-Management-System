import React from 'react';
import { Link } from 'react-router-dom';
import { useTodos } from '../../context/TodoContext';

const TodoListCard = ({ todo }) => {
  const { deleteTodo } = useTodos();

  // Safe access to stats with defaults
  const stats = todo.stats || {
    total: 0,
    completed: 0,
    pending: 0,
    failed: 0
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (window.confirm('Are you sure you want to delete this todo list? This action cannot be undone.')) {
      try {
        await deleteTodo(todo.id);
      } catch (error) {
        console.error('Failed to delete todo:', error);
      }
    }
  };

  const getCompletionPercentage = () => {
    if (stats.total === 0) return 0;
    return Math.round((stats.completed / stats.total) * 100);
  };

  const isOverdue = todo.deadlineDate && new Date(todo.deadlineDate) < new Date();

  return (
    <div className="card shadow-sm h-100 card-hover">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <h5 className="card-title mb-0 flex-grow-1 me-3">{todo.title}</h5>
          <div className="dropdown">
            <button 
              className="btn btn-sm btn-outline-secondary border-0"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-three-dots"></i>
            </button>
            <ul className="dropdown-menu">
              <li>
                <Link 
                  to={`/todos/${todo.id}`} 
                  className="dropdown-item"
                >
                  <i className="bi bi-eye me-2"></i>View Details
                </Link>
              </li>
              <li>
                <button 
                  className="dropdown-item text-danger"
                  onClick={handleDelete}
                >
                  <i className="bi bi-trash me-2"></i>Delete
                </button>
              </li>
            </ul>
          </div>
        </div>

        {todo.description && (
          <p className="card-text text-muted small mb-3">{todo.description}</p>
        )}

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <small className="text-muted">Progress</small>
            <small className="fw-bold">{getCompletionPercentage()}%</small>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div 
              className="progress-bar" 
              style={{ width: `${getCompletionPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Stats Badges */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          {stats.completed > 0 && (
            <span className="badge bg-success">
              <i className="bi bi-check-circle me-1"></i>
              {stats.completed} done
            </span>
          )}
          {stats.pending > 0 && (
            <span className="badge bg-warning text-dark">
              <i className="bi bi-clock me-1"></i>
              {stats.pending} pending
            </span>
          )}
          {stats.failed > 0 && (
            <span className="badge bg-danger">
              <i className="bi bi-exclamation-circle me-1"></i>
              {stats.failed} failed
            </span>
          )}
          {stats.total === 0 && (
            <span className="badge bg-secondary">No tasks</span>
          )}
        </div>

        {/* Dates */}
        <div className="d-flex justify-content-between align-items-center">
          <small className="text-muted">
            Created: {new Date(todo.createdDate).toLocaleDateString()}
          </small>
          {todo.deadlineDate && (
            <small className={isOverdue ? 'text-danger fw-bold' : 'text-muted'}>
              <i className="bi bi-clock me-1"></i>
              {new Date(todo.deadlineDate).toLocaleDateString()}
            </small>
          )}
        </div>
      </div>

      <div className="card-footer bg-transparent border-top-0">
        <Link 
          to={`/todos/${todo.id}`}
          className="btn btn-outline-primary w-100"
        >
          <i className="bi bi-arrow-right me-2"></i>
          Open Todo List
        </Link>
      </div>
    </div>
  );
};

export default TodoListCard;