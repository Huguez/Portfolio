'use server'

import { ProjectsManager } from "@/components"

export default async function Page() {
   
   return (<>
      <div className="mx-auto mt-10 px-5 sm:px-10 ">
         <ProjectsManager /> 
      </div>
   </>)
}
