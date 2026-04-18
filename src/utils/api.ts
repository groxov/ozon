import { ApiResponse, ApiRequestItem, Client, Employee } from '../types';

// Используем локальный бекенд или переменную окружения
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Получаем токен из localStorage
function getAuthToken(): string | null {
  return localStorage.getItem('auth_token');
}

async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = getAuthToken();
  
  try {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }));
      console.error(`API Error on ${endpoint}:`, error);
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  } catch (error) {
    console.error(`API Request failed on ${endpoint}:`, error);
    throw error;
  }
}

// ==================== REQUESTS API ====================

export const requestsApi = {
  getAll: async (): Promise<ApiResponse<ApiRequestItem[]>> => {
    return apiRequest<ApiRequestItem[]>('/requests');
  },

  create: async (data: Partial<ApiRequestItem>): Promise<ApiResponse<ApiRequestItem>> => {
    return apiRequest<ApiRequestItem>('/requests', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  getById: async (id: string): Promise<ApiResponse<ApiRequestItem>> => {
    return apiRequest<ApiRequestItem>(`/requests/${id}`);
  },

  update: async (id: string, data: Partial<ApiRequestItem>): Promise<ApiResponse<ApiRequestItem>> => {
    return apiRequest<ApiRequestItem>(`/requests/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiRequest<void>(`/requests/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== CLIENTS API ====================

export const clientsApi = {
  getAll: async (): Promise<ApiResponse<Client[]>> => {
    return apiRequest<Client[]>('/clients');
  },

  create: async (data: Partial<Client>): Promise<ApiResponse<Client>> => {
    return apiRequest<Client>('/clients', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  update: async (id: string, data: Partial<Client>): Promise<ApiResponse<Client>> => {
    return apiRequest<Client>(`/clients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiRequest<void>(`/clients/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== EMPLOYEES API ====================

export const employeesApi = {
  getAll: async (): Promise<ApiResponse<Employee[]>> => {
    return apiRequest<Employee[]>('/employees');
  },

  create: async (data: Partial<Employee>): Promise<ApiResponse<Employee>> => {
    return apiRequest<Employee>('/employees', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  update: async (id: string, data: Partial<Employee>): Promise<ApiResponse<Employee>> => {
    return apiRequest<Employee>(`/employees/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiRequest<void>(`/employees/${id}`, {
      method: 'DELETE',
    });
  },
};

// ==================== AUTH API ====================

export const authApi = {
  login: async (username: string, password: string): Promise<ApiResponse<{ token: string; user: any }>> => {
    return apiRequest<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  },

  register: async (username: string, email: string, password: string, name?: string): Promise<ApiResponse<{ token: string; user: any }>> => {
    return apiRequest<{ token: string; user: any }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password, name }),
    });
  },
};

// ==================== FINANCE API ====================

export const financeApi = {
  getTransactions: async (filters?: { type?: string; startDate?: string; endDate?: string }): Promise<ApiResponse<any[]>> => {
    const params = new URLSearchParams();
    if (filters?.type) params.append('type', filters.type);
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    
    const query = params.toString();
    return apiRequest<any[]>(`/finance/transactions${query ? `?${query}` : ''}`);
  },

  getStats: async (filters?: { startDate?: string; endDate?: string }): Promise<ApiResponse<any>> => {
    const params = new URLSearchParams();
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    
    const query = params.toString();
    return apiRequest<any>(`/finance/stats${query ? `?${query}` : ''}`);
  },

  createTransaction: async (data: { request_id?: string; type: 'income' | 'expense'; description: string; amount: number; date?: string }): Promise<ApiResponse<any>> => {
    return apiRequest<any>('/finance/transactions', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  deleteTransaction: async (id: string): Promise<ApiResponse<void>> => {
    return apiRequest<void>(`/finance/transactions/${id}`, {
      method: 'DELETE',
    });
  },
};
