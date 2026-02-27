import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Relatedproducts from '../components/Relatedproducts'

const Product = () => {

  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

 useEffect(() => {
  if (products.length > 0) {
    const found = products.find((item) => item._id === productId);

    if (found) {
      setProductData(found);

      if (found.images && found.images.length > 0) {
        setImage(found.images[0]);
      } else {
        setImage('');
      }
    }
  }
}, [productId, products]);


  if (!productData) return <div className="opacity-0"></div>;

  return (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>

      {/* Product Section */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>

           {productData.images?.map((item, index) => (
  <img
    key={index}
    onClick={() => setImage(item)}
    src={item}
    className='w-[24%] sm:w-full sm:mb-3 cursor-pointer'
    alt=""
  />
))}

          </div>

          <div className='w-full sm:w-[80%]'>
            {image && (
  <img className='w-full h-auto' src={image} alt="" />
)}

          </div>
        </div>

        {/* Product Info */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>

          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className='w-3.5' />
            <img src={assets.star_icon} alt="" className='w-3.5' />
            <img src={assets.star_icon} alt="" className='w-3.5' />
            <img src={assets.star_icon} alt="" className='w-3.5' />
            <img src={assets.star_dull_icon} alt="" className='w-3.5' />
            <p className='pl-2'>(122)</p>
          </div>

          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-3/4'>{productData.description}</p>

          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 bg-gray-100 ${size === item ? 'border-orange-500' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => addToCart(productData._id, size)}
            className='bg-black text-white px-8 py-3 text-sm active:bg-gray-700'
          >
            ADD TO CART
          </button>

          <hr className='mt-8 sm:w-4/5' />

          <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% Original Product</p>
            <p>Cash On Delivery is Available On This Product.</p>
            <p>Easy Return And Exchange Policy Within 7 Days.</p>
          </div>
        </div>
      </div>

      {/* Description & Review Section */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>

        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>
            Discover a variety of trendy and stylish dresses. Find the perfect look for any occasion. 
            Enjoy a clean and easy shopping experience. Browse our latest collections with comfort. 
            Get fast and reliable delivery to your home.
          </p>

          <p>
            Explore our collection of trendy and beautiful dresses. Find styles perfect for any event or everyday wear. 
            Enjoy an easy and smooth shopping experience. Browse through clear categories and helpful filters. 
            Discover new arrivals updated regularly. Choose from affordable prices that fit your budget. 
            Shop with confidence and secure checkout. Get fast and reliable delivery right to your doorstep.
          </p>
        </div>
      </div>

      {/* Related Products */}
      <Relatedproducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  );
};

export default Product;
