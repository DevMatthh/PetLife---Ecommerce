import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { Link } from "react-router-dom";
function Cart() {
  const { cart, total, removeItem, addItemCart } = useContext(CartContext);

  return (
    <div className="max-w-7xl w-full min-h-screen mx-auto ">
      <h1 className="text-center mt-5 font-bold text-3xl">Meu Carrinho</h1>
      {cart.length === 0 && (
        <div className="flex items-center justify-center flex-col">
          <p className="font-medium">Ops seu carrinho está vazio...</p>
          <Link
            to="/"
            className="bg-slate-600 my-3 p-1 px-3 text-white font-medium rounded"
          >
            Acessar produtos
          </Link>
        </div>
      )}
      {cart.map((item) => (
        <div
          className="flex justify-between items-center border-b-2 border-gray-300 "
          key={item.id}
        >
          <img className="w-28" src={item.cover} alt={item.title} />
          <strong>R$ {item.price}</strong>
          <div className="flex gap-2 items-center justify-center">
            <button
              onClick={() => removeItem(item)}
              className="cursor-pointer px-2 bg-emerald-700 rounded text-white font-bold"
            >
              -
            </button>
            <p>{item.amount}</p>
            <button
              onClick={() => addItemCart(item)}
              className="cursor-pointer 
               px-2 bg-emerald-700 rounded text-white font-bold"
            >
              +
            </button>
          </div>
          <strong className="float-right pr-4">
            Subtotal:{" "}
            {item.total.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </strong>
        </div>
      ))}
      {cart.length !== 0 && (
        <p className="font-bold mt-4 ml-3">Total: {total}</p>
      )}
    </div>
  );
}

export default Cart;
