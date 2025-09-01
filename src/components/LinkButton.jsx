import React from 'react'
import { Link } from 'react-router-dom'

export default function LinkButton({children, nextUrl}) {
    
  return (
    <Link to={nextUrl}
        className='bg-white text-neutral-900 border-white border-[1px] 
                    opacity-100 py-[.5rem] px-[1rem] rounded-[1rem] max-w-[100px] 
                    text-[18px] flex justify-center cursor-pointer hover:text-white hover:bg-neutral-900 transition duration-300 ease-in-out'
              >
        {children}
    </Link>
  )
}
