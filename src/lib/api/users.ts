// Users API placeholder

import { apiFetch } from './base';
import { User } from '../types';

export const usersApi = {
    getUsers: () => {
        return apiFetch<User[]>('/api/auth/getusers', {
            method: 'GET',
        });
    },

    getUser: (id: string) => {
        return apiFetch<User>(`/api/auth/getusers_id=${id}`, {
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

