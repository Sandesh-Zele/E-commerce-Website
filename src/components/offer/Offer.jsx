import React from 'react'
import './Offer.css'
import hi from '../../assets/hi-icon.png'
import arrow from '../../assets/arrow.png'
import men from '../../assets/men.webp'
const Offer = () => {
    return (
        <div className="offer">
            <div className="offer-left">
                <h2>Best Deals!    Best Deals!</h2>

                <div className="hi-icon">
                    <p>new</p>
                    <img src={hi} alt="" height="50px"/>
                </div>
                <p>Collection </p>
                <p>for everyone</p>
                <div className="latest-btn">
                <div>Latest Collection</div>
                <img src={arrow} alt="" height="25px"/>

            </div>
            </div>
            
            <div className="offer-right">
                <img src={men} alt="" height="50px" />

            </div>
        </div>
    )
}

export default Offer;