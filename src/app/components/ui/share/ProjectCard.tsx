'use client';
import { IProject } from '@/interfaces';
import placeholder from '/public/imgs/placeholder.jpg';
import Image from "next/image"
import Link from "next/link"

import { FaArrowRight } from "react-icons/fa";

interface ProjectCardProps {
   project: IProject;
}

export function ProjectCard( { project }: ProjectCardProps ) {
   
   return (
      <div className=" bg-white border border-gray-200 rounded-lg shadow-xl ">
         <Link href="/">
            <Image 
               src={ project?.image || placeholder.src } 
               className="rounded-t-lg w-full "
               alt={ project.title } 
               width={200}  
               height={200}
            />
         </Link>
         <div className="p-5">
            <Link href="/">
               <h5 className="mb-2 text-base sm:text-xl lg:text-2xl font-bold tracking-tight text-gray-900 ">{project.title }</h5>
            </Link>
            <p className="mb-3 font-normal text-sm md:text-base  text-justify text-gray-700 ">{project.description}</p>
            <Link href="/projects/wawa" className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 ">
               Read more
               <FaArrowRight className="ml-3" />
            </Link>
         </div>
      </div>
   );
}