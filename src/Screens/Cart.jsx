import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import { useSelector } from "react-redux";
import Card from "../Components/Cards/Cards";

const Cart = () => {
  const { addToCart } = useSelector((state) => state.addToCartReducer);
  const handleProfileClick = () => {
    navigate("/profile");
  };
  return (
    <div>
      <Navbar text={"Profile"} handleProfileClick={handleProfileClick} />
      {addToCart.map((e, i) => {
        return (
          <Card
            
            removeCart={true}
            completeProduct={e}
            imageSrc={e.image}
            title={e.title}
            description={e.description}
          />
        );
      })}
    </div>
  );
};

export default Cart;
