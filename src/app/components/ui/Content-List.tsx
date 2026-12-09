'use client'

import React, { ChangeEvent, useId } from 'react'
import Select, { CSSObjectWithLabel, StylesConfig } from 'react-select';
import { FaTrashAlt } from 'react-icons/fa';
import { LuPencil } from 'react-icons/lu';
import { IContentItem, ProjectType } from '@/interfaces';
import { cn } from '@/lib';
import { ContentListItem } from './Content-list-item';
import { ContentListImage } from './Content-List-Image';

interface IOption {
  value: ProjectType;
  label: string;
}

const customStyles: StylesConfig<IOption, false> = {
  control: (base: CSSObjectWithLabel, state) => ({
    ...base,
    backgroundColor: '#f9fafb',
    borderColor: state.isFocused ? '#3b82f6' : '#d1d5db',
    borderRadius: '0.5rem',
    minHeight: '42px',
    minWidth: '185px',
    boxShadow: state.isFocused ? "0 0 0 1px  #3b82f6" : 'none',
  }),
  placeholder: (base: CSSObjectWithLabel) => ({
    ...base,
    color: '#9CA3AF',
  }),
  menu: (base: CSSObjectWithLabel) => ({
    ...base,
    zIndex: 50,
  }),
  option: (base: CSSObjectWithLabel, state) => ({
    ...base,
    backgroundColor: state.isSelected ? '#2563eb' : state.isFocused ? '#eff6ff' : 'white',
    color: state.isSelected ? 'white' : '#111827',
    cursor: 'pointer',
  }),
  multiValue: (base: CSSObjectWithLabel) => ({
    ...base,
    backgroundColor: '#dbeafe',
    borderRadius: '0.375rem',
  }),
  multiValueLabel: (base: CSSObjectWithLabel) => ({
    ...base,
    color: '#1e40af',
  }),
  multiValueRemove: (base: CSSObjectWithLabel) => ({
    ...base,
    color: '#1e40af',
    ':hover': {
      backgroundColor: '#bfdbfe',
      color: '#1e40af',
    },
  }),
}

const optionsTypes: { value: ProjectType; label: string }[] = [
  { value: "text", label: "Text", },
  { value: "image", label: "Image", },
  { value: "code", label: "Code", },
  { value: "list", label: "List", },
  { value: "subtitle", label: "Subtitle", },
  { value: "gallery", label: "Gallery", },
]

interface ContentListProps {
  contentList: IContentItem[];
  deleteContent: (id: number | string) => void;
  handleContentChange: (index: number, updatedContent: IContentItem) => void;
}

export const ContentList = ({ contentList = [], deleteContent, handleContentChange }: ContentListProps) => {

  const selectId = useId();

  return <>
    {contentList.length !== 0 && <hr className='min-h-2 h-3 w-full mx-auto my-5' />}
    {
      contentList.map((content: IContentItem, index: number) => (
        <div className='min-h-72 my-5' key={`content-item-${content._id ? content._id : "new"}-${index}`}>
          <div className="flex flex-row justify-between">
            <Select
              id={`type-${index}`}
              instanceId={`select-${selectId}-${index}`}
              options={optionsTypes}
              classNamePrefix="selectType"
              styles={customStyles}
              value={
                optionsTypes.find(option => option.value === content.type) ?? undefined
              }
              onChange={(selectedOption) => {
                if (selectedOption) {
                  handleContentChange(index, { ...content, type: selectedOption.value });
                }
              }}
            />
            <div className='flex gap-x-5'>
              <button title="Delete" className="text-2xl text-red-500 hover:text-red-800" onClick={() => deleteContent(content._id ? content._id : index)}>
                <FaTrashAlt className='text-3xl' />
              </button>
            </div>
          </div>
          <div className='p-5'>
            {
              content.type === "subtitle" && (
                <input type="text"
                  className={cn(
                    "rounded-lg block w-full p-2.5 focus:outline-none",
                    "text-gray-900 bg-gray-50 border border-gray-300 focus:ring-blue-500 focus:border-blue-500",
                  )}
                  value={content?.content ?? ""}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => handleContentChange(index, { ...content, content: e.target.value })}
                  placeholder="Subtitle"
                  autoComplete="off"
                />
              )
            }
            {
              (content.type === 'text' || content.type === 'code') && (
                <textarea
                  value={content.content}
                  placeholder="Description"
                  onChange={(e: ChangeEvent<HTMLTextAreaElement>) => handleContentChange(index, { ...content, content: e.target.value })}
                  rows={6}
                  cols={50}
                  className={cn(
                    "w-full max-w-full min-w-0 min-h-72 rounded-lg block p-2.5 align-middle resize-y focus:outline-none",
                    "text-gray-900 bg-gray-50 border border-gray-300 focus:ring-blue-500 focus:border-blue-500",
                  )}
                />
              )
            }
            {
              content.type === "list" && (<ContentListItem index={index} handleContentChange={handleContentChange} content={content} />)
            }
            {
              content.type === "image" && ( <ContentListImage index={index} handleContentChange={handleContentChange} content={content}/>  )
            }
          </div>
        </div>
      ))
    }
    {contentList.length !== 0 && <hr className='min-h-2 h-3 w-full max-w-5xl mx-auto my-5' />}
  </>
}
