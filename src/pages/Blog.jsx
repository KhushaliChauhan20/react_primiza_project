import {useEffect } from 'react';
import gsap from "gsap";
import blog from '../assets/blog.png'
import BlogBlock from './BlogBlock'
import tent from '../assets/Blog/tent-house.webp'
import img2 from '../assets/Blog/2.webp'
import img3 from '../assets/Blog/3.jpg'
import img4 from '../assets/Blog/4.webp'
import img5 from '../assets/Blog/5.webp'
import img6 from '../assets/Blog/6.webp'

const Blog = () => {
   useEffect(() => {
        
        const ctx = gsap.context(() => {
  
      gsap.fromTo(
    ".section1",
    {
      opacity: 0,
    },
    {
      opacity: 1,
      duration:2,
      stagger: 0.3,
      ease: "power2.out",
    }
  );
    
        });
    
        return () => ctx.revert();
      }, []);
  const Blog_data =[
    {
      image: tent,
      heading:'Why Every Child Needs a Tent House: Benefits, Creativity & Smart Play Ideas',
      contant:'Discover why a children’s tent house is the perfect addition to your kid’s room. Learn the benefits, creative play ideas, and why PRIMIZA Tent Houses are safe, durable, and loved by kids.'
    },
    {
      image: img2,
      heading:'Simple Ways to Maintain Your Cookware for Long Life',
      contant:'Proper maintenance can extend your cookware’s life. Follow these easy PRIMIZA-approved cleaning and care tips to keep your pans and pots performing like new.'
    },
    {
      image:img3,
      heading:'Why You Shouldn’t Keep Your Kitchen Knives in a Wooden Block',
      contant:'Storing knives in wooden blocks can trap moisture and bacteria, reducing hygiene and blade life. Discover smarter and safer storage ideas with PRIMIZA solutions that keep your kitchen clean, organized, and long-lasting.'
    },
    {
      image:img4,
      heading:'Why Quality Cookware Matters in Every Indian Kitchen',
      contant:'Premium cookware ensures even heating, durability, and safe cooking. Know why investing in PRIMIZA-grade cookware transforms your daily meal prep and enhances your kitchen experience.'
    },
    {
      image:img5,
      heading:'Top Toy Storage Ideas to Keep Your Kids’ Room Clean',
      contant:'Say goodbye to scattered toys! PRIMIZA storage boxes help you organize your child’s room with ease—keeping toys accessible, safe, and neatly arranged.'
    },
    {
      image:img6,
      heading:'6 Kitchen Cleaning Tips That Make Cooking Easier',
      contant:'A cleaner kitchen leads to better cooking. Learn six simple yet effective cleaning techniques using PRIMIZA-friendly methods that help you maintain cookware, remove stains, and keep your space fresh every day.'
    }
  ]
  return (
   <>
   <section className="relative w-full min-h-[350px] md:min-h-[400px] flex items-center overflow-hidden">
   
           {/* Background Image */}
           <div className="absolute inset-0 ">
             <div className='lg:w-[50%]'></div>
             <div className=' float-end lg:w-[50%] h-80'>
               <img
                 src={blog}
                 alt="About PRIMIZA"
                 className="w-full md:h-full object-cover object-center"/>
             </div>
   
             {/* White to transparent gradient */}
             <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
           </div>
   
           {/* About Us Content */}
           <div className="relative z-10 mx-6 md:mx-12 lg:mx-6">
             <div className="bg-white rounded-3xl shadow-[0px_2px_12px_rgba(0,0,0,0.50)] 
                       h-45 w-70 lg:h-55 lg:w-100 max-w-[410px] p-8 md:p-12">
   
               <h1 className="text-4xl md:text-5xl font-bold section1">
                 Blog
               </h1>
   
               <p className="mt-5 text-lg font-semibold">
                 <span className="text-red-600">Home</span> - Blog
               </p>
   
             </div>
           </div>
   
         </section>
         <section>
          <div className='text-center text-3xl md:text-5xl font-bold section1'>P<span className='text-red-600'>R</span>IMIZA Blog & Insights</div>
          <div className='text-center text-gray-600 text-lg mt-2'>Learn how PRIMIZA products can transform your kitchen, routine, and home organization.</div>

          <div className='mt-5 lg:ms-8 flex flex-wrap gap-2 lg:gap-5 '>
            {Blog_data.map(function (data ,index){
              return(
                <BlogBlock key={index} image={data.image} heading={data.heading} content={data.contant}/>
              )
            })}
          </div>
         </section>
   </>
  )
}

export default Blog
