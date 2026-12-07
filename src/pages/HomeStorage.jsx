import React from 'react'
import storage from '../assets/Home_Storage.png'
import HomeBlock from './HomeBlock'
import img1 from '../assets/Blog/2.webp'
import img2 from '../assets/Blog/3.jpg'
import img3 from '../assets/Blog/7.webp'
import img4 from '../assets/Blog/6.webp'
import img5 from '../assets/Blog/8.webp'


const HomeStorage = () => {
  const home_storage=[
    {
      img:img1,
      title:"Plastic Storage Box",
      to:"/plastic-storage-box"
    },
    {
      img:img2,
      title:"PVC Shoe Rack ",
      to:"/#"
    },
    {
      img:img3,
      title:"PVC Multi-Purpose Storage Rack",
       to:"/#"
    },
    {
      img:img4,
      title:"Metal Storage Basket Rack",
       to:"/#"
    },
    {
      img:img5,
      title:"3-Tier Plastic Storage Cabinet",
       to:"/#"
    },
    {
      img:img1,
      title:"Plastic Storage Box",
       to:"/#"
    },
   
  ]
  return (
    <>
      <section className="relative w-full min-h-[350px] md:min-h-[400px] flex items-center overflow-hidden">
      
              <div className="absolute inset-0 ">
                <div className='lg:w-[50%] bg-white md:w-[50%] w-full'></div>
                <div className=' float-end lg:w-[55%] lg:h-80   '>
                  <img
                    src={storage}
                    alt="About PRIMIZA"
                    className="w-full md:h-full object-cover object-[right_93%]" />
                </div>
      
                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent "></div>
              </div>
      
              {/* About Us Content */}
              <div className="relative z-10 mx-6 md:mx-7 lg:mx-6 -top-[50px]">
                <div className="bg-white rounded-3xl shadow-[0px_2px_12px_rgba(0,0,0,0.50)] 
                                   h-50 w-70 md:h-55 md:w-80 lg:h-55 lg:w-150 max-w-[410px] lg:p-14 p-10 md:p-10">
      
                  <h1 className="text-[30px] md:text-[43px] font-bold section1 md:leading-[40px]">
                    Home Storage
                  </h1>
      
                  <p className="mt-5 text-lg font-semibold">
                    <span className="text-red-600">Home</span> - Home Storage
                  </p>
      
                </div>
              </div>
      
            </section>

            <section className=''>
              <div className='flex flex-wrap gap-9 ms-6 md:justify-center md:justify-start'>
                
              {home_storage.map(function (data){
                return (<>
                  <HomeBlock  img={data.img} title={data.title} to={data.to}/>
                </>)
              })}  
              </div>
            </section>
    </>
  )
}

export default HomeStorage
