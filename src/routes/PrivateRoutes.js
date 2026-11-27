
import React from "react";
import BaseLayout from "../layouts/BaseLayout";

import CartContainer from "../views/Cart/CartContainer";

var PrivateRoutes = [
  {
    path: "/cart",
    layout: BaseLayout,
    component: CartContainer,
  },
];

export default PrivateRoutes;

