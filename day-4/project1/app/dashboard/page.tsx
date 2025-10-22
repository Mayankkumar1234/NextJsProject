import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div className='flex flex-col justify-center items-center mt-12 gap-12 w-full h-full'>
      <nav className='flex gap-12'>
        <ul className='flex justify-center items-center gap-12 font-semibold text-lg'>
          <li className='hover:border-b-2' >
            <Link href="home" >Home</Link>
          </li>
            <li  className='hover:border-b-2' >
            <Link href="dashboard/about" >About</Link>
          </li>
              <li  className='hover:border-b-2' >
            <Link href="dashboard/userprofile" >UserProfile</Link>
          </li>
        </ul>
      </nav>
      <div className='flex flex-col justify-between items-center h-full w-full gap-24' >
        <div className='bg-blue-200 font-semibold  px-6 py-12 text-blue-900 rounded-md'>
          <h1>This is Dashboard Page</h1>
        </div>
        <div className='bg-orange-200 font-semibold  px-6 py-12 text-blue-900 rounded-md' >
            Total Number of Users: 100
        </div>
        <div className='bg-green-200 font-semibold  px-6 py-12 text-blue-900 rounded-md' >
   <h1>Total Number of Active Users :52 </h1>
        </div>
      </div>
    </div>
  )
}

export default page
