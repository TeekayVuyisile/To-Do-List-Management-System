import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTodos } from '../../context/TodoContext';
import TaskItem from './TaskItem';
import CreateTask from './CreateTask';
import LoadingSpinner from '../common/LoadingSpinner';

const TodoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTodo, getTodoById, deleteTodo, loading } = useTodos();
  const [showCreateTask, setShowCreateTask] = useState(false);

  useEffect(() => {
    if (id) {
      getTodoById(id);   // 🔥 Only run once when id changes
    }
  }, [id]);  // ❌ Removed getTodoById from deps

  const handleDeleteTodo = async () => {
    if (window.confirm('Are you sure you want to delete this entire todo list? All tasks will be permanently deleted.')) {
      try {
        await deleteTodo(id);
        navigate('/todos');
      } catch (error) {
        console.error('Failed to delete todo:', error);
      }
    }
  };

  if (loading && !currentTodo) {
    return (
      <div className="container py-5">
        <div className="d-flex justify-content-center align-items-center min-vh-50">
          <LoadingSpinner text="Loading todo details..." />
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
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h1 className="display-6 fw-bold text-primary">{currentTodo.title}</h1>
              {currentTodo.description && (
                <p className="lead text-muted">{currentTodo.description}</p>
              )}
            </div>
            <button 
              className="btn btn-outline-danger"
              onClick={handleDeleteTodo}
            >
              <i className="bi bi-trash me-2"></i>
              Delete Todo
            </button>
          </div>
        </div>
      </div>

      {/* Add Task Button */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="mb-0">Tasks</h5>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateTask(!showCreateTask)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add Task
        </button>
      </div>

      {/* Create Task Form */}
      {showCreateTask && (
        <div className="mb-4">
          <CreateTask 
            todoListId={id}
            onSuccess={() => setShowCreateTask(false)}
            onCancel={() => setShowCreateTask(false)}
          />
        </div>
      )}

      {/* Tasks List */}
      <div className="row">
        <div className="col-12">
          {currentTodo.tasks && currentTodo.tasks.length > 0 ? (
            currentTodo.tasks.map(task => (
              <TaskItem key={task.id} task={task} />
            ))
          ) : (
            <div className="text-center py-5">
              <i className="bi bi-clipboard-x display-1 text-muted"></i>
              <h5 className="mt-3 text-muted">No tasks yet</h5>
              <p className="text-muted">Add your first task to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoDetail;
