import React from 'react'
import Offer from '../components/offer/Offer'
import Popular from '../components/popular/Popular';
import Offers from '../Offers/Offers';
import Newcollections from '../components/newCollection/Newcollection';
import Newsletter from '../components/newsletter/Newletter';
const Shop = () => {
  return (
    <div>
        <Offer/>
        <Offers/>
        <Popular/>
        <Newcollections/>
        <Newsletter/>
    </div>
  )
}

export default Shop;