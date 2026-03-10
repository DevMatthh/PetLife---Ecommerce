import { RouterProvider } from "react-router-dom";
import { router } from "./routes";
import CartProvider from "./context/CartContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <CartProvider>
      <ToastContainer autoClose={3000} />
      <RouterProvider router={router} />
    </CartProvider>
  );
}

export default App;
