import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQty, removeFromCart } = useContext(CartContext);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Cart</h1>

      {cart.length === 0 && <p className="text-2xl font-semibold place-self-start">Your cart is empty</p>}

      {cart.map(item => (
        <div key={item.id} className="flex max-w-2xl justify-between items-center px-6 py-4 bg-green-300 backdrop-blur-lg border border-white/20 rounded-xl text-black shadow-lg my-4 transition">
          <h2>{item.name}</h2>

          <input type="number" min="1" value={item.qty} onChange={e => updateQty(item.id, Number(e.target.value))} className="w-16 border rounded-md" />

          <button onClick={() => removeFromCart(item.id)} className="bg-red-500 text-white p-1 rounded-lg">
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}
