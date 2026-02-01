import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

// Create axios instance with enhanced configuration
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // Increased to 30 seconds (default is 0 - no timeout)
  maxContentLength: 50 * 1024 * 1024, // 50MB max response size
  maxRedirects: 5, // Maximum redirects
  headers: {
    'Content-Type': 'application/json',
  },
})

// Retry configuration
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

// Request interceptor to add auth token and retry count
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Initialize retry count for retry logic
    config.retryCount = config.retryCount || 0;
    
    // Add cache busting for GET requests
    if (config.method === 'get') {
      config.params = {
        ...config.params,
        _t: Date.now() // Prevents caching issues
      }
    }
    
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`, config.retryCount > 0 ? `(Retry ${config.retryCount})` : '');
    
    return config
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error)
  }
)

// Response interceptor with retry logic for network errors
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response
  },
  async (error) => {
    const config = error.config;
    
    console.error('API Error:', {
      url: config?.url,
      method: config?.method,
      status: error.response?.status,
      message: error.message,
      retryCount: config?.retryCount
    });

    // If it's a network error (no response) and we haven't exceeded retry count, retry
    if (!error.response && config && config.retryCount < MAX_RETRIES) {
      config.retryCount += 1;
      
      console.log(`Retrying request (${config.retryCount}/${MAX_RETRIES}): ${config.url}`);
      
      // Wait before retrying (exponential backoff)
      const delay = RETRY_DELAY * config.retryCount;
      await new Promise(resolve => setTimeout(resolve, delay));
      
      return api(config);
    }
    
    // Handle specific HTTP errors
    if (error.response?.status === 401) {
      console.log('Authentication failed, redirecting to login');
      localStorage.removeItem('token')
      window.location.href = '/login'
    } else if (error.response?.status === 500) {
      console.error('Server error:', error.response.data);
    } else if (error.code === 'ECONNABORTED') {
      console.error('Request timeout:', config.url);
    } else if (error.message === 'Network Error') {
      console.error('Network error - backend may be down:', config.url);
    }
    
    return Promise.reject(error)
  }
)

export default api