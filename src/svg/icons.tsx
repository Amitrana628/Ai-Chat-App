import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
const Cart = (props:SvgProps) => (
  <Svg
   
    width="40px"
    height="40px"
    viewBox="0 0 24 24"
    fill="none"
    {...props}
  >
    <Path
      d="M6.29977 5H21L19 12H7.37671M20 16H8L6 3H3M9 20C9 20.5523 8.55228 21 8 21C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19C8.55228 19 9 19.4477 9 20ZM20 20C20 20.5523 19.5523 21 19 21C18.4477 21 18 20.5523 18 20C18 19.4477 18.4477 19 19 19C19.5523 19 20 19.4477 20 20Z"
      stroke="#000000"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default Cart;


export const Headericon = (props:SvgProps) => (
  <Svg
  
    fill="#000000"
    width="800px"
    height="800px"
    viewBox="0 0 24 24"
    role="img"
    {...props}
  >
    <Path d="M19.877 1.468 24 2.534v18.942l-4.123 1.056V1.468zM6.53 10.898l4.115 1.064v8.978L6.53 22.003V10.896zM0 2.572l4.115 1.064v16.736L0 21.428V2.572zm17.455 5.62V19.3l-4.122-1.064V9.257l4.122-1.064z" />
  </Svg>
);


