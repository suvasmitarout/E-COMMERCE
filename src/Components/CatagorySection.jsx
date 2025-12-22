import React from 'react'
import ManCategory from '../assets/man.png'
import WomanCategory from '../assets/woman.png'
import KidCategory from '../assets/kid.png'

const catagories=[
    {
        title:'Men',
        imageUrl: ManCategory,
    },
    {
        title:'Women',
        imageUrl: WomanCategory,
    },
    {
        title:'kids',
        imageUrl: KidCategory,
    },
];



const CatagorySection = () => {

    
  return (
    <div className='container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6'>
        {catagories.map((catagory,index)=>(
            <div key={index} className='relative h-64 transform transition-transform duration-300  hover:scale-105 cursor-pointer'>
                <img src={catagory.imageUrl} alt="" className='w-full h-full object-cover rounded-lg shadow-md'/>
                <div className='absolute top-20 left-12'>
                    <p className='text-xl font-bold'>{catagory.title}</p>
                    <p className='text-gray-600'>View All</p>
                </div>
            </div>
        ))}
    </div>
  )
}

export default CatagorySection