'use client'

import React, { ChangeEvent, useEffect, useRef, useState } from 'react'
import { ImageFace } from './share/ImageFace'
import { IContentItem } from '@/interfaces';

interface ContentListImageProps {
  handleContentChange: (index: number, updatedContent: IContentItem) => void;
  index: number;
  content: IContentItem;
}

export const ContentListImage = ({ handleContentChange, index, content }: ContentListImageProps) => {

  const imageRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | undefined>(undefined)

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const { files } = event.target

    if (!files || files.length === 0) {
      return
    }

    setFile(files[0])

    handleContentChange(index, { ...content, image: { file: files[0] } });
  }

  return (
    <div className="flex flex-col items-center justify-center">
      <ImageFace 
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
  )
}
