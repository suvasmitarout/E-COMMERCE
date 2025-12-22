import React, { useEffect } from 'react'
import { Catagories, mockData } from '../assets/mockData'
import InfoSection from '../Components/InfoSection';
import CatagorySection from '../Components/CatagorySection';
import { setProducts } from '../Redux/productSlice';
import { useDispatch, useSelector } from 'react-redux';
import ProductCard from '../Components/ProductCard';
import Shop from './Shop';


const Home = () => {
    const dispatch=useDispatch()
    const products=useSelector(state=>state.product)
    useEffect(()=>{
       dispatch(setProducts(mockData))
    },[])
    return (
        <div>
        <div className='bg-white mt-2 px-4 md:px-16 lg:px-24'>
            <div className='container mx-auto py-4 flex flex-col md:flex-row space-x-2'>
                <div className='w-full md:w-3/12'>
                    <div className='bg-red-600 text-white test-xs font-bold px-2 py-2.5'>SHOP BY CATAGORIES</div>
                    <ul className='space-y-4 bg-gray-100 p-3 border'>
                        {Catagories.map((catagory, index) => (
                            <li key={index} className='flex items-center text-sm font-medium'>
                                <div className='w-2 h-2 border border-red-500 rounded-full mr-2'></div>
                                {catagory}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className='w-full md:w-9/12 mt-8 md:mt-0 h-96 relative'>
                    <img src="images.webp" alt="" className='h-full w-full' />
                    <div className='absolute top-16 right-8'>
                        <p className='text-gray-600 mb-4'>Code With Yousaf</p>
                        <h2 className='text-3xl font-bold'>WELCOME TO E-SHOP</h2>
                        <p className='text-xl mt-2.5 font-bold text-gray-800'>MILLIONS+ PRODUCTS</p>
                        <button className='bg-white font-semibold text-purple-700 px-4 py-2 rounded border border-purple-700 hover:bg-purple-700 hover:text-white
                        transform transition-transform duration-300  hover:scale-105'>SHOP NOW</button>
                    </div>
                </div>
            </div>
            <InfoSection/>
            <CatagorySection/>

            <div className='container mx-auto py-12'>
                <h2 className='text-2xl font-bold mb-6 text-center'>Top Products</h2>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer'>
                    {products.products.slice(0,5).map(((product)=>(
                        <ProductCard key={product.id}product={product}/>
                    )))}
                </div>
            </div>
        </div>
        <Shop/>
        </div>
    );
};

export default Home