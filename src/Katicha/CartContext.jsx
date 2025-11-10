import { createContext, useReducer } from "react";
   let ItemReducer = (Product, action) =>{
      switch(action.type){
        case 'add': return [...Product, action.item]
      }
}


export let CartContext = createContext();

export let CartProvider = ({children}) =>{

    let [Product , dispatch] = useReducer (ItemReducer, [])
    console.log(Product)
    return(    
    <CartContext.Provider value={{Product, dispatch}}>
        {children}
    </CartContext.Provider>
     )

}