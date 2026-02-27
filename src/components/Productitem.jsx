import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

const Productitem = ({ id, images = [], name, price }) => {
  const { currency } = useContext(ShopContext);

  const productImage =
    Array.isArray(images) && images.length > 0
      ? images[0]
      : "/placeholder.png";

  return (
    <Link to={`/product/${id}`}> {/* ✅ this must match your route */}
      <div className="overflow-hidden">
        <img
          className="hover:scale-110 transition ease-in-out"
          src={productImage}
          alt={name}
        />
      </div>
      <p>{name}</p>
      <p>{currency}{price}</p>
    </Link>
  );
};

export default Productitem;
