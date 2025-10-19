import React, { useContext, useEffect, useState } from "react";
import Shopcontext from "../context/Shopcontext";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // ✅ Import useNavigate

const Cart = () => {
  const { cart, products, addTocart, setCart } = useContext(Shopcontext);
  const [cartData, setCartData] = useState([]);
  const deliveryCharge = 5; // 🚚 Fixed delivery charge
  const navigate = useNavigate(); // ✅ Initialize navigate

  // 🧮 Convert cart object into displayable array
  useEffect(() => {
    const data = [];
    for (const productId in cart) {
      const productInfo = products.find((p) => p.id == productId);
      if (!productInfo) continue;
      for (const size in cart[productId]) {
        data.push({
          ...productInfo,
          productId,
          size,
          quantity: cart[productId][size],
        });
      }
    }
    setCartData(data);
  }, [cart, products]);

  // ➕ Increase Quantity
  const increaseQty = (id, size) => {
    addTocart(id, size);
  };

  // ➖ Decrease Quantity
  const decreaseQty = (id, size) => {
    const updatedCart = structuredClone(cart);
    if (updatedCart[id][size] > 1) {
      updatedCart[id][size] -= 1;
    } else {
      delete updatedCart[id][size];
      if (Object.keys(updatedCart[id]).length === 0) {
        delete updatedCart[id];
      }
    }
    setCart(updatedCart);
  };

  // 🗑 Remove item completely
  const removeItem = (id, size) => {
    const updatedCart = structuredClone(cart);
    delete updatedCart[id][size];
    if (Object.keys(updatedCart[id]).length === 0) {
      delete updatedCart[id];
    }
    setCart(updatedCart);
  };

  // 💰 Calculate subtotal
  const subtotal = cartData.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // 🧾 Total with delivery
  const totalAmount = subtotal + (cartData.length > 0 ? deliveryCharge : 0);

  // 🛍 Navigate to Checkout Page
  const handleCheckout = () => {
    navigate("/checkout");
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6 text-black">🛒 Your Cart</h2>

      {cartData.length === 0 ? (
        <p className="text-gray-500 text-center">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartData.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-white shadow-md p-3 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div>
                  <h3 className="font-semibold text-black">{item.name}</h3>
                  <p className="text-sm text-gray-500">Size: {item.size}</p>
                  <p className="text-sm font-semibold text-blue-600">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => decreaseQty(item.productId, item.size)}
                  className="p-2 bg-gray-200 hover:bg-gray-300 rounded text-black"
                >
                  <FaMinus />
                </button>
                <span className="font-semibold text-black">{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item.productId, item.size)}
                  className="p-2 bg-gray-200 hover:bg-gray-300 rounded text-black"
                >
                  <FaPlus />
                </button>

                <button
                  onClick={() => removeItem(item.productId, item.size)}
                  className="p-2 bg-red-500 hover:bg-red-600 text-white rounded"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}

          {/* 🧾 Order Summary */}
          <div className="pt-6 border-t space-y-2">
            <div className="flex justify-between text-lg text-black">
              <p>Subtotal:</p>
              <p>${subtotal.toFixed(2)}</p>
            </div>
            <div className="flex justify-between text-lg text-black">
              <p>Delivery Charge:</p>
              <p>${cartData.length > 0 ? deliveryCharge.toFixed(2) : "0.00"}</p>
            </div>
            <div className="flex justify-between text-xl font-bold text-black">
              <p>Total:</p>
              <p className="text-green-600">${totalAmount.toFixed(2)}</p>
            </div>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold transition"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
