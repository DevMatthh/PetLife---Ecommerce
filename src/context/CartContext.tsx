import { createContext, type ReactNode, useState } from "react";
import { type ProductProps } from "../@types/ProductProps";

interface CartProviderProps {
  children: ReactNode;
}
interface CartContextData {
  cart: CartItem[];
  cartAmount: number;
  addItemCart: (newItem: ProductProps) => void;
  removeItem: (product: CartItem) => void;
  total: string;
}
interface CartItem {
  id: number;
  title: string;
  description: string;
  price: number;
  amount: number;
  total: number;
  cover: string;
}

export const CartContext = createContext({} as CartContextData);

const CartProvider = ({ children }: CartProviderProps) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [total, setTotal] = useState("");

  const addItemCart = (novoItem: ProductProps) => {
    const indexItem = cart.findIndex((item) => item.id === novoItem.id);
    if (indexItem !== -1) {
      const cartList = [...cart];
      cartList[indexItem] = {
        ...cartList[indexItem],
        amount: cartList[indexItem].amount + 1,
        total: (cartList[indexItem].amount + 1) * cartList[indexItem].price,
      };
      setCart(cartList);
      totalResultCart(cartList);
      return;
    }
    const data = {
      ...novoItem,
      amount: 1,
      total: novoItem.price,
    };
    setCart((item) => [...item, data]);
    totalResultCart([...cart, data]);
  };
  const removeItem = (product: CartItem) => {
    const indexItem = cart.findIndex((item) => item.id === product.id);

    if (cart[indexItem]?.amount > 1) {
      const cartList = cart;
      cartList[indexItem].amount = cartList[indexItem].amount - 1;
      cartList[indexItem].total =
        cartList[indexItem].total - cartList[indexItem].price;
      setCart(cartList);
      totalResultCart(cartList);

      return;
    }
    const removeItem = cart.filter((item) => item.id !== product.id);
    setCart(removeItem);
    totalResultCart(removeItem);
  };

  const totalResultCart = (items: CartItem[]) => {
    const myCart = items;
    const result = myCart.reduce((acc, item) => {
      return acc + item.total;
    }, 0);
    const resultFormated = result.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
    setTotal(resultFormated);
  };
  return (
    <CartContext.Provider
      value={{
        cart,
        cartAmount: cart.length,
        addItemCart,
        removeItem,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
