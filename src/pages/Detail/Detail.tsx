import { type ProductProps } from "../../@types/ProductProps";
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { api } from "../../services/api";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { BsCartPlus } from "react-icons/bs";
import { toast } from "react-toastify";

function Detail() {
  const [product, setProduct] = useState<ProductProps[]>([]);
  const { id } = useParams();
  const { addItemCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    const loadDetail = async () => {
      const response = await api.get(`/products/${id}`);
      setProduct([response.data]);
    };
    loadDetail();
  }, [id]);

  const handleAddItemCart = (item: ProductProps) => {
    addItemCart(item);
    toast.success("Produto adicionado no carrinho.", {
      style: {
        borderRadius: 10,
        backgroundColor: "#121212",
        color: "#fff",
      },
    });
    navigate("/cart", { replace: true });
  };

  return (
    <div className="flex items-center w-full mx-auto max-w-7xl min-h-screen flex-col">
      <section>
        {product.map((item) => (
          <section
            key={item.id}
            className=" flex items-center gap-5 flex-col lg:flex-row"
          >
            <img src={item.cover} alt="Logo do produto" className="w-lg h-lg" />

            <article className="w-full max-w-xl">
              <h1 className="text-xl font-bold mb-3">{item.title}</h1>
              <p className="text-lg  mb-2">{item.description}</p>

              <div className="flex gap-2">
                <span className="font-bold">R$ {item.price}</span>
                <button
                  onClick={() => handleAddItemCart(item)}
                  className="bg-zinc-900 p-1 rounded cursor-pointer"
                >
                  <BsCartPlus size={20} color="#fff" />
                </button>
              </div>
            </article>
          </section>
        ))}
      </section>
    </div>
  );
}

export default Detail;
