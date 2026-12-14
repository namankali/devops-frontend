import { create } from "zustand";

type AuthState = {
    isAuthenticated: boolean;
    isLoading: boolean;
    setAuthenticated: (value: boolean) => void;
    setLoading: (value: boolean) => void;
};

const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    isLoading: true,

    setAuthenticated: (value) => set({
        isAuthenticated: value,
        isLoading: false
    }),

    setLoading: (value) => set({
        isLoading: value
    })
}));

export default useAuthStore;