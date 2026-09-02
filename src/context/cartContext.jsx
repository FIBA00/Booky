/* Booky — Modern Library Atelier contexts: lightweight UI state with backend-safe authentication boundaries. */
import { createContext, useContext, useMemo, useState } from "react";
const CartContext = createContext(null);
const developmentTenant = {
  name: "Aster M.",
  username: "asterreads",
  role: "tenant_admin",
};

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  function addItem(book) {
    setItems((current) =>
      current.some((item) => item.id === book.id)
        ? current
        : [...current, { ...book, quantity: 1 }],
    );
  }
  function removeItem(id) {
    setItems((current) => current.filter((item) => item.id !== id));
  }
  return (
    <CartContext.Provider
      value={useMemo(
        () => ({ items, addItem, removeItem, count: items.length }),
        [items],
      )}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  return useContext(CartContext);
}
