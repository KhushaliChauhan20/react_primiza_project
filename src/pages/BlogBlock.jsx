import React from 'react'
import tent from '../assets/Blog/tent-house.webp'

const BlogBlock = (props) => {
  return (
   <>
    <div className='grid grid-row-2 h-150 lg:h-140 rounded-3xl ms-3 w-75 lg:w-100 md:w-87 shadow-2xl overflow-hidden lg:mb-5'>
        <div className=' h-70 w-full'><img src={props.image} alt="" className='h-full w-full object-cover'/></div>
        <div className=' h-fit w-full px-7 py-5'>
            <div className='text-2xl font-semibold leading-[27px]'>{props.heading}</div>
            <div className='mt-5 text-gray-500 leading-[23px]'>{props.content}</div>
        </div>
    </div>
   </>
  )
}

export default BlogBlock
