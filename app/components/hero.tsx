
import React from 'react'
import { Search, MapPin, ChevronDown } from 'lucide-react'

const Hero = () => {
  return (
    <>
      <section className='min-h-screen flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 px-4 sm:px-8 md:px-10 lg:px-20 py-10 sm:py-12'>

        {/* Left side */}
        <div className='flex flex-col items-center md:items-start gap-6 sm:gap-8 w-full md:w-1/2 min-w-0'>

          <p className='text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] text-center md:text-left'>
            Find Any Business,
            <br />
            <span className='text-blue-500'>Anywhere.</span>
          </p>

          <p className='text-gray-800 font-bold text-sm sm:text-base leading-relaxed text-center md:text-left'>
            Discover Businesses. Explore Their Work. Connect With Confidence.

            Looking for a reliable business or service? BizSnap makes it easier to discover businesses around you, explore what they offer, see their work and connect with the people behind them.

            From everyday services to unique businesses, find what you need in one place.
          </p>

          {/* Search area */}
          <div className='flex flex-col sm:flex-row items-stretch gap-3 w-full max-w-xl'>

            {/* Search fields */}
            <div className='flex flex-col sm:flex-row items-stretch border border-gray-300 rounded-xl w-full min-w-0 p-3 gap-3 bg-white'>

              {/* Business category */}
              <div className='flex items-center gap-2 w-full min-w-0'>
                <Search size={22} className='text-gray-400 shrink-0' />

                <input
                  type='text'
                  placeholder='Search any business category...'
                  className='outline-none w-full min-w-0 text-sm'
                />
              </div>

              {/* Divider */}
              <div className='border-t sm:border-t-0 sm:border-l border-gray-300 w-full sm:w-auto sm:h-8'></div>

              {/* Location */}
              <div className='flex items-center gap-2 w-full min-w-0'>
                <MapPin size={22} className='text-gray-500 shrink-0' />

                <input
                  type='text'
                  placeholder='Your location'
                  className='outline-none flex-1 min-w-0 text-sm'
                />

                <ChevronDown size={18} className='text-gray-500 shrink-0' />
              </div>

            </div>

            {/* Search button */}
            <button className='text-white bg-blue-700 hover:bg-blue-800 transition-colors px-6 py-3 rounded-xl w-full sm:w-auto'>
              Search
            </button>

          </div>

        </div>

        {/* Right side */}
        <div className='w-full md:w-1/2'>
          <img
            src='/hero.jpg'
            alt='Business owner showcasing their work'
            className='rounded-2xl w-full h-64 sm:h-80 md:h-[400px] lg:h-[450px] object-cover'
          />
        </div>

      </section>
    </>
  )
}

export default Hero
