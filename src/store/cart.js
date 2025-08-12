import { create } from "zustand";

export const useCart = create((set) => ({
  items: [],
  addItem: (item) =>
    set((s) => ({
      items: [
        ...s.items,
        { ...item, key: `${item.productId}-${Date.now()}-${Math.random()}` },
      ],
    })),
  updateQty: (key, qty) =>
    set((s) => ({
      items: s.items
        .map((i) => (i.key === key ? { ...i, qty } : i))
        .filter((i) => i.qty > 0),
    })),
  removeItem: (key) => set((s) => ({ items: s.items.filter((i) => i.key !== key) })),
  clear: () => set({ items: [] }),
}));


