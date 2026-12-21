import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useFavoritesStore = create(
  persist(
    (set) => ({
      favorites: [],

      // اضافه کردن یا حذف محصول از علاقه‌مندی‌ها
      toggleFavorite: (product) => {
        set((state) => {
          const isFavorite = state.favorites.some(
            (item) => item.id === product.id,
          );

          return {
            favorites: isFavorite
              ? state.favorites.filter((item) => item.id !== product.id)
              : [...state.favorites, product],
          };
        });
      },

      // حذف محصول از علاقه‌مندی‌ها
      removeFavorite: (id) => {
        set((state) => ({
          favorites: state.favorites.filter((item) => item.id !== id),
        }));
      },

      // خالی کردن علاقه‌مندی‌ها
      clearFavorites: () => {
        set({ favorites: [] });
      },
    }),
    {
      name: "favorites-storage",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

export default useFavoritesStore;
