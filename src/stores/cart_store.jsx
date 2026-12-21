import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      // محصولات سبد خرید
      cartItems: [],

      // کد تخفیف اعمال شده
      appliedDiscount: null,

      // اضافه کردن محصول به سبد خرید
      addToCart: (product) => {
        set((state) => {
          const existingItem = state.cartItems.find(
            (item) => item.id === product.id,
          );

          if (existingItem) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }

          return {
            cartItems: [
              ...state.cartItems,
              {
                ...product,
                quantity: 1,
                selectedColor: product.color?.[0] || "",
              },
            ],
          };
        });
      },

      // افزایش تعداد محصول
      increaseQuantity: (id) => {
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        }));
      },

      // کاهش تعداد محصول
      decreaseQuantity: (id) => {
        set((state) => ({
          cartItems: state.cartItems.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: Math.max(1, item.quantity - 1),
                }
              : item,
          ),
        }));
      },

      // حذف محصول
      removeFromCart: (id) => {
        set((state) => ({
          cartItems: state.cartItems.filter((item) => item.id !== id),
        }));
      },

      // خالی کردن سبد خرید
      clearCart: () => {
        set({ cartItems: [] });
      },

      // اعمال کد تخفیف
      applyDiscount: (discount) => {
        set({ appliedDiscount: discount });
      },

      // حذف کد تخفیف
      removeDiscount: () => {
        set({ appliedDiscount: null });
      },

      // تعداد کل محصولات
      getTotalQuantity: () => {
        return get().cartItems.reduce(
          (total, item) => total + item.quantity,
          0,
        );
      },

      // قیمت کل محصولات
      getGrandTotal: () => {
        return get().cartItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0,
        );
      },
    }),

    {
      name: "cart-storage",

      // ذخیره اطلاعات در localStorage
      storage: createJSONStorage(() => localStorage),

      // جلوگیری از بازیابی اطلاعات در زمان رندر سمت سرور
      skipHydration: true,

      // فقط این اطلاعات ذخیره شوند
      partialize: (state) => ({
        cartItems: state.cartItems,
        appliedDiscount: state.appliedDiscount,
      }),
    },
  ),
);

export default useCartStore;
