import { apiFetch } from './base';
import { User } from '../types';

export interface AuthResponse {
  user: User;
  token: string;
}

export interface RegisterPayload extends Partial<User> {
  password?: string;
  newTeam?: {
    name: string;
    departmentId: string;
    departmentName?: string;
    description?: string;
  };
}

export const authApi = {
  register: (userData: RegisterPayload) => {
    return apiFetch<AuthResponse>('/api/auth/register', {
      method: 'POST',
      bodyData: userData,
    });
  },

  login: (credentials: { email?: string; username?: string; password?: string }) => {
    return apiFetch<AuthResponse>('/api/auth/login', {
      method: 'POST',
      bodyData: credentials,
    });
  },

  getAllUsers: () => {
    return apiFetch<User[]>('/api/auth/getusers', {
      method: 'GET',
    });
  },

  // Note: Backend has 'deleteusers_id=' naming bug for GetUser
  getUser: (id: string) => {
    return apiFetch<User>(`/api/auth/deleteusers_id=${id}`, {
      method: 'GET',
    });
  },

  updateUser: async (id: string, userData: Partial<User>): Promise<User> => {
    const res = await apiFetch<{ user?: User; message?: string } | User>(`/api/auth/updateusers_id=${id}`, {
      method: 'PUT',
      bodyData: userData,
    });
    return (res as { user?: User }).user || (res as User);
  },

  deleteUser: (id: string) => {
    return apiFetch<{ message: string }>(`/api/auth/deleteusers_id=${id}`, {
      method: 'DELETE',
    });
  },
};
