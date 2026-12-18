import Link from "next/link"
import { TbError404 } from "react-icons/tb"

export const NotFound = () => {
   return (
      <div className="w-full content-center flex flex-col gap-2">
         <div className="mx-auto">
            <TbError404 className=" text-blue-800" size={70} />
         </div>

         <p className="text-center text-3xl font-bold text-blue-800">No projects found </p>

         <p className="text-gray-500 text-center">We couldn't find any projects yet. <br /> Please be awaiting for or <Link href="/projects"> search again </Link>.  </p>
      </div>
   )
}
