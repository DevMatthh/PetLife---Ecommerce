import { useState, useEffect, useContext } from "react";
import { type ProductProps } from "../../@types/ProductProps";
import { api } from "../../services/api";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { toast } from "react-toastify";

function Home() {
  const [products, setProducts] = useState<ProductProps[]>([]);
  const { addItemCart } = useContext(CartContext);
  useEffect(() => {
    const loadApi = async () => {
      const response = await api.get("/products");
      setProducts(response.data);
    };
    loadApi();
  }, []);

  const handleAddCartItem = (item: ProductProps) => {
    toast.success("Produto adicionado no carrinho.", {
      style: {
        borderRadius: 10,
        backgroundColor: "#121212",
        color: "#fff",
      },
    });
    addItemCart(item);
  };
  return (
    <main className="max-w-7xl w-full min-h-screen mx-auto text-center">
      <h1 className="text-3xl font-bold mt-10 mb-5">Nossos Produtos</h1>

      <div className="grid md:grid-cols-3 sm:grid-cols-1 lg:grid-cols-5 gap-6">
        {products.map((item) => (
          <article
            key={item.id}
            className="  w-full bg-white border border-gray-200 rounded-xl shadow-md p-4"
          >
            <Link to={`/detail/${item.id}`}>
              <img
                src={item.cover}
                alt={item.title}
                className="transition-transform duration-200 hover:scale-110"
              />
            </Link>
            <p className="text-[14px] font-semibold mt-2">{item.title}</p>
            <div className="flex gap-5 justify-between mt-2 font-medium ">
              {item.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
              <button
                className="cursor-pointer"
                onClick={() => handleAddCartItem(item)}
              >
                <FaShoppingCart size={18} color="#121212" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Home;
