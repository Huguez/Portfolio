'use server'

import { getProjects } from "@/actions";
import { ProjectCard, SearchBar } from "@/components";
import type { IProject } from "@/interfaces";

export default async function ProjectsPage() {

   const { projects = [] } = await getProjects(1, 3);

   return (
      <div className="container mx-auto">
         <section className="">
            <div className="mx-auto max-w-4xl">
               <h2 className="text-center text-3xl sm:text-4xl font-bold mt-10 sm:mt-14 mb-7">What I've Built ?!</h2>
            </div>

            <div className="mt-2">
               <p className="mb-2 font-light text-sm md:text-base lg:text-xl text-center text-gray-600"> A collection of my creations </p>
            </div>

            <SearchBar />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 m-5 gap-5 sm:gap-10">
               {
                  projects.map((p: IProject) => (
                     <ProjectCard key={p.id} project={p} />
                  ))
               }
            </div>

         </section>
      </div>
   );
}