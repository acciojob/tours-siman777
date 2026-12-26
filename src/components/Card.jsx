import React, { useState } from 'react'
import './Card.css'
const Card = (props) => {
    const {id,name,info,image,price}=props.data;
    const [showmore,setShowmore]=useState(false);
    function handleRemove(){
        props.removecard(id);
    }
    function handleClick(){
        setShowmore(prev=>!prev);
    }
    return (
        <div className="card single-tour">
            <h3>{name}</h3>
            <p className="tour-info">{showmore?info:info.slice(0,200)} <a style={{color:"blue",textDecoration:"underline"}} onClick={handleClick}>{showmore ? "See less" : "Show more"}</a></p>
            <img src={image}></img>
            <p className="tour-price">{price}</p>
            <button className="delete-btn" onClick={handleRemove}>Remove</button>
        </div>
    )
}

export default Card
