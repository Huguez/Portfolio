'use client'

import React, { ChangeEvent, KeyboardEvent, useState } from 'react'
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
import type { Tag } from '@/interfaces';

interface SearchBarProps { }

type ModeDisplay = 'card' | 'list'

export const SearchBar = ({ }: SearchBarProps) => {

   const [date, setDate] = useState<DateRange>({ from: undefined, to: undefined });
   const [searchTerm, setSearchTerm] = useState<string>("")
   const [orderBy, setOrderBy] = useState<string>("")
   const [tags, setTags] = useState<Tag[]>([])
   const [modeDisplay, setModeDisplay] = useState<ModeDisplay>('list')

   const handleRangeSelect = (range?: DateRange) => {
      setDate(range || { from: undefined, to: undefined });
   }

   const getDateLabel = () => {
      if (!date?.from) return "Development period";

      if (!date.to) {
         return format(date.from, "MMM dd, yyyy");
      }

      return `${format(date.from, "MMM dd, yyyy")} - ${format(date.to, "MMM dd, yyyy")}`;
   }

   const handleReset = () => {
      setDate({ from: undefined, to: undefined })
      setSearchTerm("")
   }

   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target
      const term = value

      setSearchTerm(term)
   }

   const handleKeyDown = (evt: KeyboardEvent<HTMLInputElement>) => {
      const keyCode = evt.key;

      if (keyCode === 'Enter') {
         // ToDo: trigger fetchProject({...}) with trim()

      }
   }

   const handleTags = (tag?: Tag) => {
      if (!tag) {
         setTags([])
         return
      }

      if (tags.includes(tag)) {
         const auxTags = tags.filter(_tag => _tag !== tag)
         setTags(auxTags)
         return
      }

      setTags(prevState => [tag, ...prevState])
   }

   const handleOrderBy = (e: ChangeEvent<HTMLSelectElement>) => {
      const { value } = e.target
      setOrderBy(value)
   }

   return (<>
      <div className="mt-5 flex flex-col justify-between gap-3">
         <div className="flex flex-col sm:flex-row justify-center sm:justify-between px-1 sm:mx-2 gap-3">

            <div className="flex flex-row items-center border border-gray-200 cursor-pointer rounded-lg outline-none bg-white gap-2 px-2 py-1">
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

               <IoIosClose className="text-3xl text-gray-500 hover:text-gray-700 cursor-pointer" onClick={() => setSearchTerm("")} />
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
                           checked={modeDisplay === 'card'}
                           onChange={() => modeDisplay === 'card' ? setModeDisplay('list') : setModeDisplay('card')}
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

                     <select
                        value={orderBy}
                        onChange={handleOrderBy}
                        name='orderBy'
                        className="px-2 cursor-pointer border rounded-lg text-sm border-gray-300 bg-blue-50 hover:bg-blue-100 text-blue-600 hover:text-blue-700 focus:ring-4 focus:ring-blue-300 "
                     >
                        <option value={""} className="bg-white text-gray-600 text-sm" > Order by </option>
                        <option value={"Oldest"} className="bg-white text-gray-600 text-sm" > Oldest </option>
                        <option value={"Newest"} className="bg-white text-gray-600 text-sm" > Newest </option>
                        <option value={"A - Z"} className="bg-white text-gray-600 text-sm" > A - Z </option>
                        <option value={"Z - A"} className="bg-white text-gray-600 text-sm" > Z - A </option>
                     </select>
                  </div>

                  <button
                     className='sm:hidden block p-2 cursor-pointer border rounded-xl border-gray-300 bg-blue-50 hover:bg-blue-100 text-blue-600 hover:text-blue-700 focus:ring-4 focus:ring-blue-300'
                     title='Reset'
                     onClick={handleReset}
                  >
                     <RxReset className='text-xl font-black' />
                  </button>
               </div>
            </div>
         </div>

         <div className='flex flex-col sm:flex-row justify-between px-1 sm:mx-2'>
            <div className=''>
               <div className='flex flex-row flex-wrap justify-center sm:justify-start gap-3 mt-3 '>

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

            <button
               className='hidden sm:block p-2 cursor-pointer border rounded-xl border-gray-300 bg-blue-50 hover:bg-blue-100 text-blue-600 hover:text-blue-700 focus:ring-4 focus:ring-blue-300'
               title='Reset'
               onClick={handleReset}
            >
               <RxReset className='text-xl font-black' />
            </button>
         </div>
      </div>
      <hr className='my-5 w-11/12 mx-auto' />
   </>
   )
}
