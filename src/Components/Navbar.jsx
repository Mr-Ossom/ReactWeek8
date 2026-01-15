import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { ShoppingCart } from "lucide-react";


export default function Navbar() {
  const { cart } = useContext(CartContext);

  return (
    <nav className="flex justify-between items-center p-4 bg-black text-white">
      <h1 className="text-xl font-bold">GetStore</h1>

      <div className="space-x-4 flex">
      <Link to="/" className="text-xl font-semibold">Home</Link>

      <Link to="/cart" className="relative">
        <ShoppingCart />
        {cart.length > 0 && (
          <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 rounded-full">
            {cart.length}
          </span>
        )}
      </Link>
      </div>
    </nav>
  );
}
