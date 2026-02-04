import React from "react";
import { useEffect } from "react";

const DeleteCar = ({ onClick }) => {
    return (
        <button onClick={onClick}>
            Delete Car
        </button>
    )
}
export default DeleteCar;