import { ACTION_TYPES } from "../actions/actionTypes";
import { updateObject } from "../utils";

export const initialState = {
  isAuth: false,
  userData: {},
  userDetail:{},
  productData:[],
  productDetail:{},
  cartItems:[],
  totalPrice:0
};

const ProcductReducer = (state = initialState, { type, payload }) => {
  switch (type) {     
     case ACTION_TYPES.PRODUCT_LIST:
      return { ...state, productData: payload };
      case ACTION_TYPES.PRODUCT_DETAIL:
        return { ...state, productDetail: payload };
        case ACTION_TYPES.ADD_TO_CART:
          
          const updatedCartItems = [...state.cartItems, payload];
          const totalPrice = updatedCartItems.reduce((sum, item) => sum + Number(item.price), 0);
          return { ...state, cartItems: updatedCartItems,totalPrice:totalPrice };
          case ACTION_TYPES.REMOVE_FROM_CART:
            const filteredCartItems = state.cartItems.filter(item => item.id !== payload);
            const newTotalPrice = filteredCartItems.reduce((sum, item) => sum + Number(item.price), 0);
           console.log("filteredCartItems",filteredCartItems,newTotalPrice);
            return { ...state, cartItems: filteredCartItems, totalPrice: newTotalPrice };
    default:
      return { ...state };
  }
}; 

export default ProcductReducer;
