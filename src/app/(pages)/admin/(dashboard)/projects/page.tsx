import Link from 'next/link'

import { getProjects } from "@/actions";
import { SearchBar } from "@/components";
import { LuSearchCode } from "react-icons/lu";
import { TbError404 } from "react-icons/tb";

export default async function ProjectsPage() {

   const { projects } = await getProjects(1, 3);

   return (
      <div className="mx-auto mt-3 sm:mt-10 md:container">
         <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-3xl sm:text-4xl font-bold mt-10 sm:mt-14 mb-7">My Projects!</h2>
         </div>

         <SearchBar />

         <div className="">
            {
               projects && projects.length !== 0 && (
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
            
            <br />

            {
               projects && projects.length !== 0 && (
                  <div className="w-full content-center flex flex-col gap-2">

                     <div className="mx-auto">
                        <TbError404  className=" text-blue-800" size={70} />
                     </div>

                     <p className="text-center text-3xl font-bold text-blue-800">No projects found </p>

                     <p className="text-gray-500 text-center">We couldn't find any projects yet. <br /> Please be awaiting for or <Link href="/projects"> search again </Link>.  </p>

                  </div>
               )
            }
            <br />
         </div>
      </div>
   )
}