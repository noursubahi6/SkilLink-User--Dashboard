import { create } from "zustand";

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem("skillink_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const useAuthStore = create((set) => ({
  token: localStorage.getItem("skillink_token") || null,
  user: getStoredUser(),
  isAuthenticated: Boolean(localStorage.getItem("skillink_token")),

  login: ({ token, user }) => {
    localStorage.setItem("skillink_token", token);
    localStorage.setItem("skillink_user", JSON.stringify(user));
    set({
      token,
      user,
      isAuthenticated: true,
    });
  },

  logout: () => {
    localStorage.removeItem("skillink_token");
    localStorage.removeItem("skillink_user");
    set({
      token: null,
      user: null,
      isAuthenticated: false,
    });
  },
}));