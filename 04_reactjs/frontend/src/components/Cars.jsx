import React from "react";
import { useEffect } from "react";

const Cars = ({make, model, year, price}) => {
    

    return (
        <li>
            <p>Make: {make}</p>
            <p>Model: {model}</p>
            <p>Year: {year}</p>
            <p>Price: ${price}</p>
        
        </li>  
    )
}

export default Cars;