import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlinePets } from "react-icons/md";
import { CartContext } from "../../context/CartContext";

function Header() {
  const { cartAmount } = useContext(CartContext);
  return (
    <header className="w-full h-[60px] bg-emerald-700 flex items-center sm:p-6 md-p-6">
      <div className="flex mx-auto justify-between max-w-7xl w-full">
        <Link
          to="/"
          className="text-2xl text-white font-bold flex gap-1 items-center"
        >
          PetLife <MdOutlinePets />
        </Link>
        <Link to="/cart" className="flex items-center relative ">
          <FaShoppingCart size={22} color="#fff" />
          {cartAmount > 0 && (
            <span className="absolute -top-3 -right-3 px-2.5 bg-red-500 rounded-full w-6 h-6 flex items-center justify-center text-white text-xs ">
              {cartAmount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}

export default Header;
