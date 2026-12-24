'use client'

import React from 'react'
import placeholder from '/public/imgs/placeholder.jpg';
import Image from "next/image"
import { DisplayMode, IProject, IProjects } from '@/interfaces'
import { LuPencil } from 'react-icons/lu';
import { FaTrashAlt } from 'react-icons/fa';
import { Badge } from './share/Badge';
import { ProjectCard } from './share/ProjectCard';
import { ButtonFloat } from '..';
import { usePathname, useRouter,} from 'next/navigation'

interface ProjectsListProps {
   projects: IProjects;
   displayMode: DisplayMode;
}

export const ProjectList = ({ projects, displayMode }: ProjectsListProps) => {

   const router = useRouter()
   const pathname = usePathname()
   const isAdmin: boolean = !!pathname.includes("admin")

   const getFullDate = (project: IProject) => {
      const myDate = new Date(project.createdAt)
      return `${myDate.getDate() < 10 ? "0" + myDate.getDate() : myDate.getDate()}/${myDate.getMonth()}/${myDate.getFullYear()}`
   }

   const handleEdithProject = (project: IProject) => {
      if ( isAdmin ) {
         router.push( `/admin/projects/${ project.slung }` )
         return
      }
      router.push( `/projects/${ project.slung }` )
   }

   const handleDeleteProject = (project: IProject) => {
      if ( isAdmin ) {
         alert("modal con todo el kit")
         return
      }
      console.log( "delete" );
   }

   const handleNewProject = ()=> {
      if ( isAdmin ) {
         router.push( "/admin/projects/new" )
      }
   }

   return (<>
      {displayMode === 'list' ?
         <div className="overflow-x-auto px-0 py-6">
            <table className="mt-4 w-full min-w-[1000px] table-fixed text-left">
               <thead>
                  <tr>
                     <th className="w-16 p-4">#</th>
                     <th className="w-15 p-4">Title</th>
                     <th className="w-25 p-4">Image</th>
                     <th className="w-[300px] p-4">Description</th>
                     <th className="w-[180px] p-4">Tags</th>
                     <th className="w-fit p-4">Created At</th>
                     <th className="w-28 p-4 text-right">Actions</th>
                  </tr>
               </thead>
               <tbody>
                  {projects.map((project, index) => (
                     <tr
                        key={`project-${project.id}-row-${index}`}
                        className="border-b border-blue-gray-50 align-middle"
                     >
                        <td className="p-4">
                           {index + 1}
                        </td>

                        <td className="p-4 truncate">
                           {project.title}
                        </td>

                        <td className="p-4">
                           <Image
                              src={project?.image || placeholder.src}
                              className="rounded-lg w-full object-cover w-5/12"
                              alt={project.title || "No title"}
                              width={500}
                              height={500}
                           />
                        </td>

                        <td className="p-4">
                           <p className="truncate">
                              {project.description}
                           </p>
                        </td>

                        <td className="p-4">
                           <div className="grid grid-cols-2 gap-2 ">
                              {project.tags.map(tag => (
                                 <Badge key={tag} tag={tag} />
                              ))}
                           </div>
                        </td>

                        <td className="p-4">
                           {
                              getFullDate(project)
                           }
                        </td>

                        <td className="p-4">
                           <div className="flex items-center justify-end gap-2">
                              <LuPencil onClick={() => handleEdithProject(project)} className="cursor-pointer text-xl text-blue-600" />

                              <FaTrashAlt onClick={() => handleDeleteProject(project)} className="cursor-pointer text-xl text-red-600" />
                           </div>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div > :
         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch'>
            {projects.length > 0 && projects.map((project: IProject, index: number) => (
               <ProjectCard project={project} key={`project-card-${index}`} />
            ))}
         </div>
      }
      <ButtonFloat onClick={handleNewProject} />
   </>)
}