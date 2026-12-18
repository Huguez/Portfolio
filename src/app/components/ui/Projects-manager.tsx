'use client'

import React, { ChangeEvent, KeyboardEvent, useEffect, useState } from 'react'
import { SearchBar } from './Search-bar'
import type { DisplayMode, IProject, Tag } from '@/interfaces'
import { LuSearchCode } from 'react-icons/lu'
import { ProjectList } from './Project-list'
import { Pagination } from './Pagination'
import { DateRange } from 'react-day-picker'
import { getProjects } from '@/actions'
import { cn } from '@/lib'

interface ProjectsManagerProps { }

export const ProjectsManager = ({ }: ProjectsManagerProps) => {

   const [displayMode, setDisplayMode] = useState<DisplayMode>( 'card' )
   const [paginationSize, setPaginationSize] = useState<number>(5)
   const [paginationIndex, setPaginationIndex] = useState<number>(1)

   const [searchTerm, setSearchTerm] = useState<string>("")
   const [orderBy, setOrderBy] = useState<string>("")
   const [date, setDate] = useState<DateRange>({ from: undefined, to: undefined });
   const [tags, setTags] = useState<Tag[]>([])
   const [projects, setProjects] = useState<IProject[]>([]);
   const [count, setCount] = useState<number>(0);

   const fetchProjects = async () => {
      try {
         const query = { pages: paginationIndex, limit: paginationSize, orderBy, tags, searchTerm, date }
         const { projects: projectsList = [], count: countAux } = await getProjects(query)

         setProjects(projectsList)
         setCount(countAux)

      } catch (error) {
         console.log(error);
      }
   }

   const handleSelectPageIndex = (page?: number, direction?: number) => {
      if (direction) {
         console.log(paginationIndex + direction);
         setPaginationIndex(prevState => prevState + direction < 1 ? prevState : prevState + direction)
      } else {
         if (page) {
            setPaginationIndex(page)
         }
      }
   }

   const handlePagination = (e: ChangeEvent<HTMLSelectElement>) => {
      setPaginationSize(Number(e.target.value))
   }

   const handleRangeSelect = (range?: DateRange) => {
      setDate(range || { from: undefined, to: undefined });
   }

   const handleReset = async () => {
      setDate({ from: undefined, to: undefined })
      setSearchTerm("")
      setPaginationSize(5)
      setPaginationIndex(1)
      setSearchTerm("")
      setOrderBy("")
      setTags([])
      await fetchProjects()
   }

   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target
      const term = value

      setSearchTerm(term)
   }

   const handleOrderBy = (e: ChangeEvent<HTMLSelectElement>) => {
      const { value } = e.target
      setOrderBy(value)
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

   const handleKeyDown = async (evt: KeyboardEvent<HTMLInputElement>) => {
      const keyCode = evt.key;

      if (keyCode === 'Enter') {
         await fetchProjects()
      }
   }

   const handleClearSearch = async () => {
      setSearchTerm("")
      await fetchProjects()
   }

   useEffect(() => {
      fetchProjects()
   }, [paginationSize, paginationIndex, orderBy, tags, date])

   return (<div className='w-10/12 mx-auto' >
      <SearchBar
         paginationNumber={paginationSize}
         displayMode={displayMode}
         date={date}
         searchTerm={searchTerm}
         orderBy={orderBy}
         tags={tags}
         handlePagination={handlePagination}
         handleDisplayMode={() => setDisplayMode(prevState => prevState === 'card' ? 'list' : 'card')}
         handleRangeSelect={handleRangeSelect}
         handleClearSearch={handleClearSearch}
         handleReset={handleReset}
         handleChange={handleChange}
         handleOrderBy={handleOrderBy}
         handleTags={handleTags}
         handleKeyDown={handleKeyDown}
      />
      {
         projects.length !== 0 ?
            <ProjectList projects={projects} displayMode={displayMode} /> :
            (<div className="w-full content-center flex flex-col gap-2 my-10">

               <div className="bg-blue-100 rounded-lg mx-auto w-fit p-2">
                  <LuSearchCode className=" text-blue-800" size={70} />
               </div>

               <p className="text-center text-3xl font-bold text-blue-800">Projects Not Found !</p>

               <p className="text-gray-500 text-center">
                  We couldn't find any projects matching your search or selected filters.
                  <br /> Try adjusting your criteria.
               </p>

               <button type="button"
                  onClick={handleReset}
                  className={cn(
                     "outline-none cursor-pointer, focus:ring-4 focus:ring-blue-300",
                     "bg-blue-600 hover:bg-blue-800 rounded-lg py-2 px-4 mx-auto",
                     "font-bold text-white text-sm",
                  )}
               >
                  Clear all filters
               </button>
            </div>)
      }
      <Pagination
         handleSelectPageIndex={handleSelectPageIndex} 
         paginationSize={paginationSize}
         paginationIndex={paginationIndex} count={count} 
      />
   </div>)
}