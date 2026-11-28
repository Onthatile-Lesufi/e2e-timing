import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import CartImage from "../assets/svgs/ShoppingCart.svg";

const CartButton = () => {
    const ticketsOrdered = localStorage.length > 0;
    
    return(
        <>
            {ticketsOrdered?
                <Link to={"/checkout"} className="z-10 fixed right-15 bottom-10 drop-shadow-sm text-white bg-white w-18 h-18 rounded-full border-rouge border-3 hover:cursor-pointer flex justify-center p-2.5 pt-3.5 pl-2.25">
                    <img src={CartImage}/>
                </Link>
            :   
                <></>
            }
        </>
    )
}

export default CartButton;
