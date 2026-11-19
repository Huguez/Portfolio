'use client'

import React from 'react'
import { ModalTypeEnum, useUI } from '@/context';

export const UploadCV = () => {

   const {handleShowModal} = useUI()

   return <>
      <span
         onClick={() => handleShowModal( ModalTypeEnum.CV )}
         className="outline-none cursor-pointer	 font-bold text-white bg-green-600 hover:bg-green-800 rounded-lg text-sm py-2 px-4"
      >
         Upload CV
      </span>
   </>
}
