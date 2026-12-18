'use server'

import { getProjects } from "@/actions";
import { ProjectCard, SearchBar } from "@/components";
import type { IProject } from "@/interfaces";
import { LuSearchCode } from "react-icons/lu";


export default async function Page() {

   const { projects = [], count } = await getProjects(1, 3);

   return (
      <div className="container mx-auto">
         <section className="">
            <div className="mx-auto max-w-4xl">
               <h2 className="text-center text-3xl sm:text-4xl font-bold mt-10 sm:mt-14 mb-7">What I've Built ?!</h2>
            </div>

            <div className="mt-2">
               <p className="mb-2 font-light text-sm md:text-base lg:text-xl text-center text-gray-600"> A collection of my creations </p>
            </div>

            {/* <SearchBar /> */}

            <div className="my-5">
               {
                  projects.length === 0 && (
                     <div className="w-full content-center flex flex-col gap-2">

                        <div className="bg-blue-100 rounded-lg mx-auto w-fit p-2">
                           <LuSearchCode className=" text-blue-800" size={70} />
                        </div>

                        <p className="text-center text-3xl font-bold text-blue-800">Projects Not Found !</p>

                        <p className="text-gray-500 text-center">We couldn't find any projects matching your search or selected filters. <br /> Try adjusting your criteria.</p>

                        <button type="button"
                           className="outline-none cursor-pointer	font-bold text-white bg-blue-600 hover:bg-blue-800 rounded-lg text-sm py-2 px-4 mx-auto"
                        >
                           Clear all filters
                        </button>
                     </div>
                  )
               }
            </div>

         </section>
      </div>
   );
}