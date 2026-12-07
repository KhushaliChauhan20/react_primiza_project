import React from 'react'
import { Link } from 'react-router-dom'

const HomeBlock = (props) => {
  return (
    <>
      <div className="h-96 w-75 p-3 overflow-hidden rounded-2xl shadow-[0px_2px_12px_rgba(0,0,0,0.25)]">
  <div className="h-70 w-full overflow-hidden rounded-lg">
    <img
      src={props.img}
      alt=""
      className="h-full w-full object-cover object-[center_93%]"
    />
  </div>
  <div className='p-3 flex flex-col gap-2'>
    <div>{props.title}</div>
    <div className=''><button className='rounded-full bg-black text-white text-sm p-2 hover:bg-red-700 font-semibold'><Link to={props.to}>View Product</Link></button></div>
  </div>
</div>
    </>
  )
}

export default HomeBlock
