'use client'

import React, { ChangeEvent, RefObject } from 'react'
import { ImageFace } from './share/ImageFace';
import { FieldConfig, FieldInputProps, FormikErrors, FormikTouched } from 'formik';
import { IAboutMeForm } from '@/interfaces';

interface AboutMeFormProps {
   handleSubmit: () => void;
   getFieldProps: (nameOrOptions: string | FieldConfig<any>) => FieldInputProps<any>;
   image: string | undefined;
   file: File | undefined;
   imageRef: RefObject<HTMLInputElement>;
   handleFile: (_: ChangeEvent<HTMLInputElement>) => void;
   errors: FormikErrors<IAboutMeForm>;
   touched: FormikTouched<IAboutMeForm>;
}

export const AboutMeForm = ({ handleSubmit, getFieldProps, image, file, imageRef, handleFile, errors, touched }: AboutMeFormProps) => (
   <div className="w-full max-w-screen-2xl min-w-0 mx-auto px-7 mt-5">

      <form
         onSubmit={handleSubmit}
         className="flex flex-col w-full min-w-0 gap-5"
      >
         <div className="flex flex-row items-center justify-between gap-3">
            <h3 className="min-w-0 font-semibold uppercase text-lg md:text-2xl lg:text-3xl text-blue-600">
               About me
            </h3>

            <button
               className="shrink-0 outline-none cursor-pointer font-bold text-white bg-blue-600 hover:bg-blue-800 rounded-lg text-sm py-2 px-5 sm:px-8"
               type="submit"
            >
               Save
            </button>
         </div>


         <div className="flex flex-col md:flex-row w-full min-w-0 gap-5">
            <div className="flex flex-col items-center w-full md:w-auto md:shrink-0 min-w-0">
               <ImageFace
                  img={image}
                  file={file}
                  onClick={() => imageRef.current?.click()}
               />

               <input
                  ref={imageRef}
                  onChange={handleFile}
                  type="file"
                  accept="image/*"
                  className="hidden"
               />
            </div>

            <div className="flex flex-col w-full min-w-0">
               <textarea
                  rows={4}
                  {...getFieldProps("description")}
                  placeholder="Description"
                  className={`w-full max-w-full min-w-0 rounded-lg block p-2.5 align-middle min-h-96 resize-y ${errors.description && touched.description
                     ? "bg-red-50 border border-red-500 text-red-900 placeholder-red-700 focus:ring-red-500 focus:border-red-500"
                     : "text-gray-900 bg-gray-50 border border-gray-300 focus:ring-blue-500 focus:border-blue-500"
                     }`}
               />

               {errors.description && touched.description && (
                  <p className="mt-2 text-sm text-red-600">
                     <span className="font-medium">Oops,</span> {errors.description}!
                  </p>
               )}
            </div>

         </div>
      </form>
   </div>
)