import axios from 'axios';

const API_BASE_URL = '/api';

// Real authentication service connecting to Spring Boot backend
export async function login(email, password) {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email,
      password
    });
    
    const { token, userEmail, userName, role, provider } = response.data;
    
    // Store token in localStorage
    localStorage.setItem('authToken', token);
    localStorage.setItem('userRole', role);
    localStorage.setItem('userName', userName);
    localStorage.setItem('userEmail', userEmail);
    localStorage.setItem('authProvider', provider || 'password');
    
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login failed');
  }
}

export async function register(email, password, name) {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/register`, {
      email,
      password,
      name
    });
    
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Registration failed');
  }
}

export async function oauthLogin(provider, token, email, name) {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/oauth/${provider}`, {
      provider,
      token,
      email,
      name
    });
    const { token: tkn, userEmail, userName, role, provider: prov } = response.data;
    localStorage.setItem('authToken', tkn);
    localStorage.setItem('userRole', role);
    localStorage.setItem('userName', userName);
    localStorage.setItem('userEmail', userEmail);
    localStorage.setItem('authProvider', prov || provider);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'OAuth login failed');
  }
}

export function setAuthToken(token) {
  localStorage.setItem('authToken', token);
}

export function getAuthToken() {
  return localStorage.getItem('authToken');
}

export function getUserRole() {
  return localStorage.getItem('userRole');
}

export function getUserName() {
  return localStorage.getItem('userName');
}

export function getUserEmail() {
  return localStorage.getItem('userEmail');
}

export function getAuthProvider() {
  return localStorage.getItem('authProvider') || 'password';
}

export function clearAuthToken() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('userRole');
  localStorage.removeItem('userName');
  localStorage.removeItem('userEmail');
  localStorage.removeItem('authProvider');
}

export function isAuthenticated() {
  return !!getAuthToken();
}

// Setup axios interceptor to include auth token in all requests
axios.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle 401 responses
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      clearAuthToken();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
