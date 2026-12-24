'use client';
import { IProject } from '@/interfaces';
import placeholder from '/public/imgs/placeholder.jpg';
import Image from "next/image"
import Link from "next/link"

import { FaArrowRight } from "react-icons/fa";
import { cn } from '@/lib';
import { Badge } from '@/components';
import { usePathname } from 'next/navigation';

interface ProjectCardProps {
   project: Partial<IProject>;
}

export function ProjectCard({ project }: ProjectCardProps) {
   const pathname = usePathname()
   const isAdmin: boolean = !!pathname.includes("admin")

   const href = isAdmin ? `/admin/projects/${project.slung}` : `/projects/${project.slung}`

   return (
      <div className={cn(
         "flex h-full flex-col overflow-hidden",
         "bg-white border border-gray-200 rounded-lg shadow-xl",
         "transition ease-in-out delay-200 hover:scale-110 ",
      )}>
         <Link href="/" className='shrink-0'>
            <Image
               src={project?.image || placeholder.src}
               className="rounded-t-lg w-full object-cover"
               alt={project.title || "No title"}
               width={200}
               height={200}
            />
         </Link>
         <div className="p-5 flex flex-col flex-1">
            <Link href="/">
               <h5 className="mb-2 text-base sm:text-xl lg:text-2xl font-bold tracking-tight text-gray-900 ">{project.title}</h5>
            </Link>
            <p className="mb-3 font-normal text-sm md:text-base text-gray-700 text-justify line-clamp-3 md:line-clamp-4">
               {project.description}
            </p>
            <section className='flex flex-row flex-wrap gap-1 my-1'>
               {!!project.tags && project.tags.map((tag, index) => <Badge key={project.title + "-" + tag + "-" + index} tag={tag} />)}
            </section>
            <Link href={ href }
               className={cn(
                  "w-fit inline-flex items-center px-3 py-2 mt-5 bg-blue-700 rounded-lg hover:bg-blue-800",
                  "text-sm font-medium text-center text-white",
                  "focus:ring-4 focus:outline-none focus:ring-blue-300",
               )}
            >
               Read more
               <FaArrowRight className="ml-3" />
            </Link>
         </div>
      </div>
   );
}