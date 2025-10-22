import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div className='w-full h-full' >
      <div className='flex justify-between items-center h-full w-full'>
        <img  className='w-22 h-12' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFw-tDDe2rIoMO8qCg6s-Lnib0XJ61rStbGA&s" alt="" />
        <div>
          <ul className='flex gap-8 text-lg font-medium pr-12'>
           <li>
            <Link href="/"  >
             Home
           </Link>
           </li>
           <li>
            <Link href='products/allproducts' >
              All Products
            </Link>
           </li>
           <li>
            <Link href='products/specificproduct' >
              Specific Product
            </Link>
           </li>
          </ul>
        </div>
      </div>
      <div className='flex justify-center items-center   w-[20vw] flex-col gap-4   h-[200px] bg-gray-200 mt-20 mx-auto rounded-lg'> 
        <h2  >This is the Home Page</h2>
      </div>
    </div>
  )
}

export default page
