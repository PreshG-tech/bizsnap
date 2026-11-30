import React from 'react'
import { Search } from 'lucide-react'
import { Image } from 'lucide-react'
import { Handshake } from 'lucide-react'

const Hiw = () => {
  return (
      <section className='flex flex-col items-center py-16 px-4 sm:px-8 gap-4'>
          <p className='text-3xl sm:text-4xl font-bold text-blue-600 text-center'>
  How BizSnap Works
      </p>
      <p>Three simple steps to get started</p>
          <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-6xl mt-8'>
          <div className='flex flex-col items-center gap-4 p-6 rounded-2xl border shadow-md bg-white'>

<div className='bg-blue-100 h-10 w-10 rounded-full flex items-center justify-center'>
  <p className='text-xl font-bold text-blue-900'>1</p>
</div>

<Search size={35} className='text-blue-500' />

<p className='text-xl font-bold text-blue-950'>
  Discover
</p>

<p className='text-center text-gray-600'>
  Find businesses around you.
</p>

</div><div className='flex flex-col items-center gap-4 p-6 rounded-2xl border shadow-md bg-white'>

<div className='bg-blue-100 h-10 w-10 rounded-full flex items-center justify-center'>
  <p className='text-xl font-bold text-blue-900'>1</p>
</div>

<Image size={35} className='text-blue-500' />

<p className='text-xl font-bold text-blue-950'>
  Explore
</p>

<p className='text-center text-gray-600'>
  View their works and services
</p>

</div><div className='flex flex-col items-center gap-4 p-6 rounded-2xl border shadow-md bg-white'>

<div className='bg-blue-100 h-10 w-10 rounded-full flex items-center justify-center'>
  <p className='text-xl font-bold text-blue-900'>1</p>
</div>

<Handshake size={35} className='text-blue-500' />

<p className='text-xl font-bold text-blue-950'>
  Connect
</p>

<p className='text-center text-gray-600'>
  Contac the business and Seal the deal
</p>

</div>
          </div>
    </section>
  )
}

export default Hiw