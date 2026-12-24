import React from 'react'
import { IoIosAdd } from 'react-icons/io';

interface ButtonFloatProps {
   onClick : () => void;
}

export const ButtonFloat = ( { onClick }:ButtonFloatProps ) => {
   return (
      <button
         type='button'
         onClick={onClick}
         className="fixed bottom-7 right-7 z-10 outline-none cursor-pointer hover:bg-green-800 bg-green-600 rounded-full focus:ring-4 focus:ring-green-200 hover:text-white text-white border-none"
      >
         <IoIosAdd className='text-5xl' />
      </button>
   )
}
