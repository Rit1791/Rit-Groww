import React from 'react'
import Laptop from "./../assets/laptop.jpg"

function Analytics() {
  return (
    <div className='w-full bg-white py-16 px-4'>
        <div className='max-w-[1240px] mx-auto grid md:grid-cols-2'>
            <img className='w-[500px] mx-auto my-4' src={Laptop} alt="/" />
            <div className='flex flex-col justify-center'>
                <p className='text-[#00df9a] font-bold'>DATA ANALYTICS DASHBOARD</p>
                <h1 className='md:text-4xl sm:text-3xl text-2xl font-bold py-2'>Managa Data Analytics Centrally</h1>
                <p>At RIT-GROWW Data Analytics, we transform raw data into meaningful insights that drive smarter decisions and measurable growth. Our team specializes in advanced analytics, predictive modeling, and business intelligence to help organizations uncover hidden patterns, optimize performance, and stay ahead of market trends. Whether you're a startup aiming to understand customer behavior or an enterprise streamlining operations, we deliver data-driven strategies tailored to your goals. With innovation, precision, and transparency at our core, we empower businesses to grow confidently in a data-first world.</p>
                <button className='bg-black text-[#00df9a] w-[200px] rounded-md font-medium my-6 mx-auto md:mx-0 px-6 py-3 '>Get Started</button>
            </div>            
        </div>
    </div>
  )
}

export default Analytics