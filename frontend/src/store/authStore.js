import create from 'zustand';

export const useAuthStore = create((set) => ({
  token: localStorage.getItem('token') || null,
  user: JSON.parse(localStorage.getItem('user')) || null,
  phone: localStorage.getItem('phone') || null,

  setToken: (token) => {
    localStorage.setItem('token', token);
    set({ token });
  },

  setUser: (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    set({ user });
  },

  setPhone: (phone) => {
    localStorage.setItem('phone', phone);
    set({ phone });
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('phone');
    set({ token: null, user: null, phone: null });
  },

  switchRole: (role) => {
    set((state) => ({
      user: { ...state.user, primaryRole: role }
    }));
  }
}));
