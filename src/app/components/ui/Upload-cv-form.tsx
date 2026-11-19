'use client'

import { useState } from "react"
import { FileUploader } from "react-drag-drop-files"
import { PDFViewer } from '@embedpdf/viewer-react';
import { useUI } from "@/context/UIcontext";
import { updateResume } from "@/actions";
import { useStorage, ModalTypeEnum } from '@/context';
import { toast } from "sonner";

const fileTypes = ["PDF"];

export const UploadCVForm = () => {

   const { handleHideModal, loading, modalType } = useUI()
   const { getValue } = useStorage()
   const [file, setFile] = useState<File | undefined>(undefined)

   const handleChange = (_file: File | File[]) => {

      if (Array.isArray(_file)) {
         setFile(_file[0]);
      } else {
         setFile(_file);
      }
   };

   const handleCancel = () => {
      setFile(undefined);
      handleHideModal()
   }

   const handleSaveCV = async () => {
      try {
         if (!file) {
            return;
         }

         const formData = new FormData();

         loading.run()

         formData.append("cv", file);

         const resp = await updateResume(formData, getValue("token"))

         if (!resp.ok) {
            const errors = new Object(resp.errors)
            Object.keys(errors).forEach(err => {
               resp.errors && toast.error(resp.errors[err].msg);
            })
            loading.stop()
            return
         }
         
         toast.success("CV uploaded successfully!")
         loading.stop()
         handleHideModal()

      } catch (error) {
         console.error("Error saving CV:", error);
      }
   }

   if ( modalType !== ModalTypeEnum.CV ) {
      return null
   }

   return (
      <div className="flex flex-col gap-5">
         <h3 className="font-semibold uppercase text-xl lg:text-2xl text-center my-auto text-blue-600"> Upload CV </h3>
         {
            !file && (
               <div className="w-full rounded-lg flex flex-col justify-center items-center cursor-pointer">
                  <FileUploader
                     multiple={false}
                     handleChange={handleChange}
                     name="file"
                     types={fileTypes}
                  />
               </div>
            )
         }
         {file && (
            <div className="w-full ">
               <PDFViewer src={file} style={{ height: '48vh', width: '100%' }} />
            </div>

         )}
         <div className='flex flex-row justify-evenly gap-5'>
            <button
               onClick={handleCancel}
               type="button"
               className="outline-none cursor-pointer	font-bold text-gray-700 bg-gray-300 hover:bg-gray-400 rounded-lg text-sm py-2 px-4 w-1/3 mx-auto"
            >
               Cancel
            </button>
            <button
               type="button"
               onClick={handleSaveCV}
               className="outline-none cursor-pointer	font-bold text-white bg-blue-600 hover:bg-blue-800 rounded-lg text-sm py-2 px-4 w-1/3 mx-auto"
            >
               save
            </button>
         </div>
      </div>
   )
}