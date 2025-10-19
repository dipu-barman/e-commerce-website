import React, { useState } from "react";
import Shopcontext from "./Shopcontext";
import { toast } from "react-toastify";
import products from "../assets/product.json/all .json";

const ShopContextProvider = ({ children }) => {
  const [search, setSearch] = useState("");
  const [showSearch, setshowSearch] = useState(false);
  const [cart, setCart] = useState({}); // ✅ Object not array

  const addTocart = (itemid, size) => {
    if (!size) {
      toast.error("Please select a size");
      return;
    }

    const cartData = structuredClone(cart);

    if (cartData[itemid]) {
      if (cartData[itemid][size]) {
        cartData[itemid][size] += 1;
      } else {
        cartData[itemid][size] = 1;
      }
    } else {
      cartData[itemid] = {};
      cartData[itemid][size] = 1;
    }

    setCart(cartData);
  };

  const getcart = () => {
    let totalcount = 0;
    for (const itemId in cart) {
      for (const size in cart[itemId]) {
        totalcount += cart[itemId][size];
      }
    }
    return totalcount;
  };

  const info = {
    search,
    setSearch,
    showSearch,
    setshowSearch,
    cart,
    setCart,
    addTocart,
    getcart,
    products
  };

  return (
    <Shopcontext.Provider value={info}>
      {children}
    </Shopcontext.Provider>
  );
};

export default ShopContextProvider;
