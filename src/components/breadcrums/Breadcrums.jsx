import React from 'react'
import "./Breadcrums.css";
import arrow_icon from "../../assets/arrow.png"
const Breadcrums = (props) => {
    const { product } = props;
    return (
        <div className='bredcrums'>
            Home <img src={arrow_icon} alt="" height="10px" /> SHOP <img src={arrow_icon} alt="" height="10px" />{product.category} <img src={arrow_icon} alt="" height="10px" /> {product.name}
        </div>
    )
}

export default Breadcrums;