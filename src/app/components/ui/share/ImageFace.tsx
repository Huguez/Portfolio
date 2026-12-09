"use client"

import React, { useEffect, useState } from 'react'
import Image from "next/image"
import { cn } from '@/lib';
import placeholder from '/public/imgs/placeholder.jpg';

interface ImageFaceProps {
   file?: File;
   img?: string;
   full?: boolean;
   onClick: () => void;
}

export const ImageFace = ({ full, img, file, onClick }: ImageFaceProps) => {

   const [url, setUrl] = useState<string>(placeholder.src)

   const getImageUrl = (): void => {
      
      if (!!img) {
         setUrl(img)
      } else if (file) {
         setUrl(URL.createObjectURL(file));
      }
   }

   useEffect(() => {
      getImageUrl()
   }, [file, img])

   return (
      <div
         onClick={onClick}
         className={
            cn(
               "w-full min-w-0 mx-auto border-2 border-dotted border-slate-300 ",
               " rounded-lg overflow-hidden cursor-pointer transition-colors",
               "hover:border-slate-500 hover:bg-slate-100 ",
               `${ !full ? "max-w-[400px]" : "" }`
            )
         }
      >
         <Image
            src={url}
            className="block w-full h-auto object-contain rounded-lg"
            alt={url}
            width={400}
            height={100}
         />
      </div>
   )
}
