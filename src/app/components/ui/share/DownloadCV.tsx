'use client'

import { toast } from "sonner";

export const DownloadCV = () => {

   const fetchCV = async () => {
      try {
         const link = document.createElement("a");

         link.href = "/api/download-resume";
         link.download = "Carlos_Huguez_Resume.pdf";

         document.body.appendChild(link);
         link.click();
         link.remove();

      } catch (err) {
         console.log(err);
         toast.error("Error downloading CV, please try again later.");
      }
   }

   return <span onClick={fetchCV}
      className="outline-none cursor-pointer	 font-bold text-white bg-blue-600 hover:bg-blue-800 rounded-lg text-sm py-2 px-4"
   >
      Download CV
   </span>
}