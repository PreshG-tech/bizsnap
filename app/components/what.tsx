import React from 'react'
import { Store, Users } from 'lucide-react'

const What = () => {
  return (
    <section className='flex flex-col items-center p-5 sm:p-8 md:p-10 gap-8 md:gap-10 w-full'>
      <div className='flex justify-center text-center'>
        <p className='text-2xl sm:text-3xl md:text-4xl text-blue-600 font-bold font-poppins'>
          What Brings You to BizSnap?
        </p>
      </div>
          {/*first card */}
      <div className='flex flex-col sm:flex-row justify-center items-center gap-6 md:gap-10 w-full px-2 sm:px-4'>

        <div className='w-full max-w-md min-h-[280px] p-4 sm:p-5 rounded-2xl border shadow-md bg-blue-100 flex flex-row gap-2 overflow-hidden'>

          <div className='flex flex-col gap-4 sm:gap-5 w-1/2 min-w-0'>
            <Store size={45} className='text-blue-900 sm:w-[60px] sm:h-[60px]' />

            <p className='text-xl sm:text-2xl text-blue-950'>
              I'm a Business Owner
            </p>

            <p className='text-sm sm:text-base'>
              Showcase your work and reach more customers.
            </p>

            <button className='text-white bg-blue-900 p-2 rounded-2xl text-xs sm:text-sm'>
              Join as Business Owner
            </button>
          </div>

          <div className='w-1/2 min-w-0 flex items-center justify-center'>
            <img
              src="/businessman.jpg"
              alt="Business owner"
              className='w-full h-full min-h-[240px] object-cover rounded-r-2xl'
            />
          </div>
        </div>
       
        
        <div className='w-full max-w-md min-h-[280px] p-4 sm:p-5 rounded-2xl border shadow-md bg-blue-100 flex flex-row gap-2 overflow-hidden'>

          <div className='flex flex-col gap-4 sm:gap-5 w-1/2 min-w-0'>
            <Users size={45} className='text-blue-900 sm:w-[60px] sm:h-[60px]' />

            <p className='text-xl sm:text-2xl text-blue-950'>
            I'm a Customer
            </p>

            <p className='text-sm sm:text-base'>
            Discover businesses and find the services you need
            </p>

            <button className='text-white bg-blue-900 p-2 rounded-2xl text-xs sm:text-sm'>
              Explore Businesses
            </button>
          </div>

          <div className='w-1/2 min-w-0 flex items-center justify-center'>
            <img
              src="/customer.jpg"
              alt="Business owner"
              className='w-full h-full min-h-[240px] object-cover rounded-r-2xl'
            />
          </div>

        </div>

          </div>
          
    </section>
  )
}

export default What