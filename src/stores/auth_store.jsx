import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,

      // مشخص می‌کند اطلاعات کاربر از localStorage خوانده شده یا نه
      hasHydrated: false,

      setHasHydrated: (value) => set({ hasHydrated: value }),

      login: (userData) => set({ user: userData }),

      updateUser: (newData) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...newData } : null,
        })),

      logOut: () => set({ user: null }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,

      partialize: (state) => ({
        user: state.user,
      }),

      // بعد از خواندن اطلاعات localStorage، وضعیت Hydration را تغییر بده
      onRehydrateStorage: () => (state, error) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);

export default useAuthStore;

