import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWishlistStore = create(
  persist(
    (set, get) => ({
      wishlist: [],

      addToWishlist: (product) => {
        if (!get().wishlist.find((item) => item.id === product.id)) {
          set({ wishlist: [...get().wishlist, product] });
        }
      },

      removeFromWishlist: (id) => {
        set({ wishlist: get().wishlist.filter((item) => item.id !== id) });
      },

      toggleWishlist: (product) => {
        const exists = get().wishlist.find((item) => item.id === product.id);
        if (exists) {
          get().removeFromWishlist(product.id);
        } else {
          get().addToWishlist(product);
        }
      },
    }),
    { name: "wishlist-storage" },
  ),
);

export default useWishlistStore;
