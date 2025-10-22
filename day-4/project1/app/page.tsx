import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div className='flex flex-col justify-center items-center mt-12 gap-12'>
      <div className='flex gap-12' >
        <Link href="home" >Home Page</Link>
        <Link href="dashboard" >Dashboard</Link>
      </div>
      <h1>This is Main Page</h1>
      
    </div>
  )
}

export default page
