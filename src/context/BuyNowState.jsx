import React, { useState } from "react";
import BuyNowContext from "./BuyNowContext";

const BuyNowState = ({ children }) => {
  const [buyNowItem, setBuyNowItem] = useState(null);

  return (
    <BuyNowContext.Provider value={{ buyNowItem, setBuyNowItem }}>
      {children}
    </BuyNowContext.Provider>
  );
};

export default BuyNowState;
