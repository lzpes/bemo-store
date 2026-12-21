import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { products } from "../data/catalog";
type Item = { id: string; quantity: number };
type Cart = {
  items: Item[];
  add: (id: string) => void;
  setQuantity: (id: string, n: number) => void;
  total: number;
  count: number;
  notice: string;
  storageError: boolean;
};
const Context = createContext<Cart | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [storageError, setStorageError] = useState(false);
  const [items, setItems] = useState<Item[]>(() => {
    try {
      const data = JSON.parse(localStorage.getItem("bemo-bag") || "[]");
      return Array.isArray(data)
        ? data
            .filter(
              (v: Item) =>
                v &&
                products.some((p) => p.id === v.id) &&
                Number.isInteger(v.quantity) &&
                v.quantity > 0 &&
                v.quantity <= 20,
            )
            .filter(
              (v: Item, i: number, a: Item[]) =>
                a.findIndex((x) => x.id === v.id) === i,
            )
        : [];
    } catch {
      return [];
    }
  });
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      localStorage.setItem("bemo-bag", JSON.stringify(items));
    } catch {
      setStorageError(true);
    }
  }, [items]);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => setNotice(""), 3200);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  function setQuantity(id: string, n: number) {
    setItems((old) =>
      n <= 0
        ? old.filter((v) => v.id !== id)
        : old.map((v) =>
            v.id === id ? { ...v, quantity: Math.min(20, n) } : v,
          ),
    );
  }
  function add(id: string) {
    setItems((old) =>
      old.some((v) => v.id === id)
        ? old.map((v) =>
            v.id === id ? { ...v, quantity: Math.min(v.quantity + 1, 20) } : v,
          )
        : [...old, { id, quantity: 1 }],
    );
    setNotice("Produto adicionado à sacola demonstrativa.");
  }
  const total = items.reduce(
    (sum, v) =>
      sum + (products.find((p) => p.id === v.id)?.price || 0) * v.quantity,
    0,
  );
  return (
    <Context.Provider
      value={{
        items,
        add,
        setQuantity,
        total,
        count: items.reduce((a, v) => a + v.quantity, 0),
        notice,
        storageError,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useCart() {
  const value = useContext(Context);
  if (!value) throw new Error("Sacola indisponível");
  return value;
}
