import React, { useContext } from 'react'
import {Shopcontext} from '../Context/Shopcontext.jsx';
import { useParams } from 'react-router';
import Breadcrums from '../components/breadcrums/Breadcrums.jsx';
import ProductDisplay from '../components/productDisplay/ProductDisplay.jsx';
import Description from '../components/description/Description.jsx';
import RelatedProducts from '../components/relatedProducts/RelatedProducts.jsx';



const Product = () => {
  const { all_product } = useContext(Shopcontext);
const { productId } = useParams();
const product = all_product.find((e) => e.id === Number(productId)); 
  return (
    <div>
        <Breadcrums product={product}/>
        <ProductDisplay product={product}/>
        <Description/>
        <RelatedProducts/>
        
    </div>
  )
};

export default Product;