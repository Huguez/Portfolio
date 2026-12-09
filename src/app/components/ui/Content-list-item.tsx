'use client'

import { IContentItem } from '@/interfaces';
import { cn } from '@/lib';
import React, { ChangeEvent, useState } from 'react'
import { FaTrashAlt } from 'react-icons/fa';

interface ContentListItemProps {
   handleContentChange: (index: number, updatedContent: IContentItem) => void;
   index: number;
   content: IContentItem;
}

export const ContentListItem = ({ content, index, handleContentChange }: ContentListItemProps) => {

   const [list, setList] = useState<string[]>([])
   const [contentValue, setContentValue] = useState<string>("")
   const [ordered, setOrdered] = useState<boolean>(false)

   const handleDeleteItem = (itemIndex: number): void => {
      const updatedList = list.filter((_, i) => i !== itemIndex);
      setList(updatedList);
      handleContentChange(index, { ...content, items: updatedList, ordered: ordered });
   }

   return (
      <div>
         <ul className="list-disc pl-5">
            {list.map((item, itemIndex) => (
               <li className="flex items-center gap-2" key={`list-${item}-${itemIndex}`}>
                  <FaTrashAlt className='text-md text-red-600 cursor-pointer ' onClick={() => handleDeleteItem(itemIndex)} />
                  - {item}
               </li>
            ))}
         </ul>

         <div className="flex flex-row justify-left gap-3 mt-3 ">
            <input
               type="text"
               placeholder="Add a list item"
               value={contentValue}
               onChange={(e: ChangeEvent<HTMLInputElement>) => setContentValue(e.target.value)}
               onKeyDown={(e) => {
                  if (e.key === 'Enter' && contentValue.trim() !== '') {
                     e.preventDefault();
                     setList([...list, contentValue.trim()]);
                     handleContentChange(index, { ...content, items: list, ordered: ordered });
                     setContentValue('');
                  }
               }}
               className={cn(
                  "rounded-lg block w-1/3 min-w-0 p-2.5 focus:outline-none",
                  "text-gray-900 bg-gray-50 border border-gray-300 focus:ring-blue-500 focus:border-blue-500",
               )}
            />

            <label htmlFor={`ordered-${index}`} className="my-auto text-gray-700">
               Ordered
            </label>

            <input
               type="checkbox"
               className="border-2 focus:border-blue-500 my-auto w-5 h-5 cursor-pointer"
               checked={ordered}
               title='order'
               onChange={() => ordered ? setOrdered(false) : setOrdered(true)}
            />
         </div>
      </div>
   )
}
