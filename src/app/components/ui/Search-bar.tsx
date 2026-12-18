'use client'

import React, { ChangeEvent, KeyboardEvent } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { type DateRange } from 'react-day-picker'
import { FaBorderAll, FaCalendarAlt, FaListUl } from 'react-icons/fa'
import { RxReset } from "react-icons/rx";
import { IoIosClose } from 'react-icons/io'
import { IoSearch } from 'react-icons/io5'
import { format } from "date-fns";
import { cn, TAGS } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import type { DisplayMode, Tag, Tags } from '@/interfaces';

interface SearchBarProps {
   displayMode: DisplayMode;
   handleDisplayMode: () => void;
   paginationNumber: number;
   handlePagination: (e: ChangeEvent<HTMLSelectElement>) => void;
   date: DateRange;
   handleRangeSelect: () => void;
   searchTerm: string;
   handleClearSearch: () => void;
   orderBy: string;
   tags: Tags;
   handleReset: () => void;
   handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
   handleOrderBy: (e: ChangeEvent<HTMLSelectElement>) => void;
   handleTags: (_?: Tag) => void;
   handleKeyDown: (evt: KeyboardEvent<HTMLInputElement>) => void;
}

export const SearchBar = ({
   displayMode, paginationNumber, date,
   searchTerm, orderBy, tags,
   handleClearSearch, handleKeyDown,
   handleChange, handlePagination,
   handleDisplayMode, handleReset,
   handleRangeSelect, handleOrderBy,
   handleTags
}: SearchBarProps) => {

   const getDateLabel = () => {
      if (!date?.from) return "Development period";

      if (!date.to) {
         return format(date.from, "MMM dd, yyyy");
      }

      return `${format(date.from, "MMM dd, yyyy")} - ${format(date.to, "MMM dd, yyyy")}`;
   }

   return (<>
      <div className="mt-5 w-full min-w-96 flex flex-col justify-between gap-3">
         <div className="flex flex-col sm:flex-row justify-center sm:justify-between px-1 sm:mx-2 gap-3">

            <div className="flex flex-row items-center border border-gray-200 cursor-pointer rounded-lg bg-white gap-2 px-2 py-1 outline-none focus:ring-4 focus:ring-blue-300">
               <IoSearch className="text-3xl text-blue-500 hover:text-blue-700 cursor-pointer" />

               <input
                  id="search"
                  name="search"
                  type="text"
                  value={searchTerm}
                  onChange={handleChange}
                  onKeyDown={handleKeyDown}
                  className="w-full text-sm sm:text-md outline-none"
                  placeholder="Search Projects..."
                  autoComplete="off"
               />

               <IoIosClose className="text-3xl text-gray-500 hover:text-gray-700 cursor-pointer" onClick={handleClearSearch} />
            </div>

            <div className="flex flex-col sm:flex-row gap-2">

               <Popover>
                  <PopoverTrigger asChild>
                     <Button
                        variant="outline"
                        className={cn(
                           "w-full sm:w-auto justify-start text-left font-normal ",
                           "bg-blue-50 text-blue-600 border-gray-300",
                           "hover:bg-blue-100 text-blue-700",
                           "focus:ring-4 focus:ring-blue-300",
                        )}
                     >
                        <FaCalendarAlt className="mr-2 h-4 w-4" />
                        {getDateLabel()}
                     </Button>
                  </PopoverTrigger>

                  <PopoverContent className="w-auto p-0" align="start">
                     <Calendar
                        mode={"range"}
                        selected={date}
                        onSelect={handleRangeSelect}
                        numberOfMonths={2}
                     />
                  </PopoverContent>
               </Popover>

               <div className="flex flex-row justify-between gap-2">
                  <div className='flex flex-row gap-2'>
                     <label className="inline-flex items-center cursor-pointer ">
                        <input
                           type="checkbox"
                           className="sr-only peer"
                           checked={displayMode === 'card'}
                           onChange={handleDisplayMode}
                        />

                        <div
                           className="relative flex items-center justify-between
                              w-16 h-8 px-2 rounded-full bg-blue-600 peer-focus:ring-4
                              peer-focus:ring-blue-300 transition-colors duration-300
                              after:content-[''] after:absolute after:left-1 after:w-6
                              after:h-6 after:bg-white after:rounded-full after:shadow
                              after:transition-transform after:duration-300
                              peer-checked:after:translate-x-8"
                        >
                           <FaListUl className="text-white text-lg z-10" />
                           <FaBorderAll className="text-white text-lg z-10" />
                        </div>
                     </label>
                  </div>

                  <div className='block sm:hidden flex flex-row gap-2'>
                     <select
                        value={paginationNumber}
                        onChange={(e) => handlePagination(e)}
                        name='paginationNumber'
                        className={cn(
                           "px-2 border rounded-lg border-gray-300 bg-blue-50 hover:bg-blue-100 ",
                           "text-sm text-blue-600 hover:text-blue-700",
                           "outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer"
                        )

                        }
                     >
                        <option value={5} className="bg-white text-gray-600 text-sm"> 5 </option>
                        <option value={10} className="bg-white text-gray-600 text-sm"> 10 </option>
                        <option value={15} className="bg-white text-gray-600 text-sm"> 15 </option>
                        <option value={20} className="bg-white text-gray-600 text-sm"> 20 </option>
                        <option value={25} className="bg-white text-gray-600 text-sm"> 25 </option>
                     </select>

                     <select
                        value={orderBy}
                        onChange={handleOrderBy}
                        name='orderBy'
                        className={cn(
                           "px-2 border rounded-lg border-gray-300 bg-blue-50 hover:bg-blue-100",
                           "text-blue-600 hover:text-blue-700 text-sm",
                           "cursor-pointer focus:ring-4 focus:ring-blue-300"
                        )}
                     >
                        <option value={""} className="bg-white text-gray-600 text-sm" > Order by </option>
                        <option value={"Oldest"} className="bg-white text-gray-600 text-sm" > Oldest </option>
                        <option value={"Newest"} className="bg-white text-gray-600 text-sm" > Newest </option>
                        <option value={"A - Z"} className="bg-white text-gray-600 text-sm" > A - Z (Title) </option>
                        <option value={"Z - A"} className="bg-white text-gray-600 text-sm" > Z - A (Title) </option>
                     </select>

                     <button
                        className={cn(
                           "p-2 border rounded-xl ",
                           "text-blue-600 hover:text-blue-700 border-gray-300 bg-blue-50 hover:bg-blue-100",
                           "cursor-pointer outline-none focus:ring-4 focus:ring-blue-300",
                        )}
                        title='Reset'
                        onClick={handleReset}
                     >
                        <RxReset className='text-xl font-black' />
                     </button>
                  </div>
               </div>
            </div>
         </div>


         <div className='flex flex-row justify-between gap-2'>

            <div className='my-auto w-full'>
               <div className='flex gap-2 justify-center sm:justify-start'>
                  <span onClick={() => handleTags()}
                     className={cn(
                        "text-center cursor-pointer border border-solid text-xs font-medium px-1.5 py-1 max-w-24 rounded-xl",
                        tags.length !== 0 ? "bg-white border-gray-600 text-gray-600 hover:border-blue-600 hover:text-blue-600 " : "border-blue-600 bg-blue-600 text-white"
                     )}
                  >
                     All
                  </span>

                  <span onClick={() => handleTags(TAGS.FRONTEND)}
                     className={cn(
                        "text-center cursor-pointer text-xs font-medium px-1.5 py-1 rounded-xl border-solid border max-w-24 ",
                        !tags.includes(TAGS.FRONTEND) ? "bg-white border-gray-600 text-gray-600 hover:border-blue-600 hover:text-blue-600 " : "border-blue-600 bg-blue-600 text-white"
                     )}
                  >
                     Frontend
                  </span>

                  <span onClick={() => handleTags(TAGS.BACKEND)}
                     className={cn(
                        "text-center cursor-pointer text-xs font-medium px-1.5 py-1 rounded-xl border-solid border max-w-24 ",
                        !tags.includes(TAGS.BACKEND) ? "bg-white border-gray-600 text-gray-600 hover:border-blue-600 hover:text-blue-600 " : "border-blue-600 bg-blue-600 text-white"
                     )}

                  >
                     Backend
                  </span>

                  <span onClick={() => handleTags(TAGS.FULLSTACK)}
                     className={cn(
                        "text-center cursor-pointer text-xs font-medium px-1.5 py-1 rounded-xl border-solid border max-w-24 ",
                        !tags.includes(TAGS.FULLSTACK) ? "bg-white border-gray-600 text-gray-600 hover:border-blue-600 hover:text-blue-600 " : "border-blue-600 bg-blue-600 text-white"
                     )}
                  >
                     Full Stack
                  </span>

                  <span onClick={() => handleTags(TAGS.MOVIL)}
                     className={cn(
                        "text-center cursor-pointer text-xs font-medium px-1.5 py-1 rounded-xl border-solid border max-w-24 ",
                        !tags.includes(TAGS.MOVIL) ? "bg-white border-gray-600 text-gray-600 hover:border-blue-600 hover:text-blue-600 " : "border-blue-600 bg-blue-600 text-white"
                     )}
                  >
                     Movil
                  </span>
               </div>
            </div>

            <div className='hidden sm:flex flex flex-row gap-2'>
               <select
                  value={paginationNumber}
                  onChange={(e) => handlePagination(e)}
                  name='paginationNumber'
                  className={cn(
                     "px-2 border rounded-lg border-gray-300 bg-blue-50 hover:bg-blue-100 ",
                     "text-sm text-blue-600 hover:text-blue-700",
                     "outline-none focus:ring-4 focus:ring-blue-300 cursor-pointer"
                  )

                  }
               >
                  <option value={5} className="bg-white text-gray-600 text-sm"> 5 </option>
                  <option value={10} className="bg-white text-gray-600 text-sm"> 10 </option>
                  <option value={15} className="bg-white text-gray-600 text-sm"> 15 </option>
                  <option value={20} className="bg-white text-gray-600 text-sm"> 20 </option>
                  <option value={25} className="bg-white text-gray-600 text-sm"> 25 </option>
               </select>

               <select
                  value={orderBy}
                  onChange={handleOrderBy}
                  name='orderBy'
                  className={cn(
                     "px-2 border rounded-lg border-gray-300 bg-blue-50 hover:bg-blue-100",
                     "text-blue-600 hover:text-blue-700 text-sm",
                     "cursor-pointer focus:ring-4 focus:ring-blue-300"
                  )}
               >
                  <option value={""} className="bg-white text-gray-600 text-sm" > Order by </option>
                  <option value={"Oldest"} className="bg-white text-gray-600 text-sm" > Oldest </option>
                  <option value={"Newest"} className="bg-white text-gray-600 text-sm" > Newest </option>
                  <option value={"A - Z"} className="bg-white text-gray-600 text-sm" > A - Z (Title) </option>
                  <option value={"Z - A"} className="bg-white text-gray-600 text-sm" > Z - A (Title) </option>
               </select>

               <button
                  className={cn(
                     "p-2 border rounded-xl ",
                     "text-blue-600 hover:text-blue-700 border-gray-300 bg-blue-50 hover:bg-blue-100",
                     "cursor-pointer outline-none focus:ring-4 focus:ring-blue-300",
                  )}
                  title='Reset'
                  onClick={handleReset}
               >
                  <RxReset className='text-xl font-black' />
               </button>
            </div>

         </div>
      </div>
      <hr className='my-5 w-full sm:w-9/12  mx-auto' />
   </>
   )
}
