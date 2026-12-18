'use client'

import { cn } from '@/lib'
import React from 'react'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'

interface PaginationProps {
   count: number;
   paginationSize: number;
   handleSelectPageIndex: (_?: number, __?: number) => void;
   paginationIndex: number;
}

export const Pagination = ({ paginationSize, count, handleSelectPageIndex, paginationIndex }: PaginationProps) => {

   const limit = Math.ceil(count / paginationSize) || 1;
   const pageButtons = new Array(limit).fill(0).map((_, index) => index + 1)
   
   return (
      <div className="my-5">
         <nav aria-label="Pagination" className='flex justify-center sm:justify-end ' >
            <ul className="inline-flex -space-x-px">
               <li
                  onClick={() => paginationIndex >= 1 && handleSelectPageIndex(undefined, -1)}
                  className={cn(
                     "my-auto py-4 px-3 align-middle",
                     "border border-gray-300 rounded-l-lg",
                     paginationIndex === 1 ? "bg-gray-50 text-gray-300 cursor-not-allowed" : "bg-white cursor-pointer text-gray-500 hover:text-blue-700 hover:bg-gray-100"
                  )}>
                  <IoIosArrowBack />
               </li>
               {
                  pageButtons.map((value) => (
                     <li
                        key={"pagination-index-"+value}
                        onClick={() => handleSelectPageIndex(value, undefined)}
                        className={cn(
                        "border border-gray-300 hover:bg-gray-100",
                        "my-auto py-3 px-3 align-middle cursor-pointer",
                        "text-gray-500 hover:text-blue-700",
                        paginationIndex === value ? "bg-blue-100 text-gray-700" : "bg-white"
                     )}>
                        { value }
                     </li>
                  ))
               }
               <li
                  onClick={() => paginationIndex !== limit && handleSelectPageIndex(undefined, 1)}
                  className={cn(
                     "my-auto py-4 px-3 align-middle",
                     "border border-gray-300 rounded-r-lg",
                     paginationIndex === limit ? "bg-gray-50 text-gray-300 cursor-not-allowed" : "bg-white cursor-pointer text-gray-500 hover:text-blue-700 hover:bg-gray-100"
                  )}>
                  <IoIosArrowForward />
               </li>
            </ul>
         </nav>
      </div>
   )
}