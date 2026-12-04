
import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='bg-white h-14 sm:h-15 mt-3 sm:mt-5 p-2 flex flex-row items-center sticky top-0 z-20    w-[95%] rounded-xl border justify-between border-gray-200 mx-auto shadow-xl gap-1'>

      <div className='text-lg sm:text-2xl text-[#0A2A5E] shrink-0'>
        <p>BizSnap.</p>
      </div>

      <ul className='flex flex-row items-center gap-1 sm:gap-4 md:gap-8 text-[10px] min-[380px]:text-xs sm:text-sm md:text-base whitespace-nowrap'>

        <li>
          <Link href='/'>Home</Link>
        </li>

        <li ><Link href='/'>Disover</Link></li>
        <li ><Link href='/'>About</Link></li>
       
      </ul>

      <div className='bg-linear-to-br from-blue-900 via-blue-500 to-blue-900 rounded items-center justify-center hover:from-sky-600 hover:via-sky-500 hover:to-sky-600 flex h-8 sm:h-10 w-auto px-2 sm:px-3 shrink-0 transition-transform duration-150 active:scale-105'>

        <Link href='/' className='text-xs sm:text-base text-white font-bold font-serif whitespace-nowrap'>
          Sign up
        </Link>

      </div>

    </nav>
  )
}

export default Navbar
