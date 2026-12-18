
import { ProjectsManager  } from "@/components";

export const dynamic = 'force-dynamic'; 

export default async function ProjectsPage() {

   return (
      <div className="mx-auto mt-3 sm:mt-10 md:container">
         
         <div className="mx-auto max-w-4xl">
            <h2 className="text-center text-3xl sm:text-4xl font-bold mt-10 sm:mt-14 mb-7">My Projects!</h2>
         </div>

         <ProjectsManager />
         
      </div>
   )
}