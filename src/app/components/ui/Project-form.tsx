'use client'

import { useRouter } from "next/navigation";
import React, { ChangeEvent, useId, useRef, useState } from 'react'
import Select from 'react-select';
import { useFormik } from 'formik'
import * as Yup from "yup"
import { useStorage, useUI } from '@/context';
import { IContentItem, IProject, Tags } from '@/interfaces';
import { cn, TAGS, } from '@/lib';
import { ImageFace } from '..';
import { IoIosAdd } from "react-icons/io";
import { ContentList } from './Content-List';
import { toast } from 'sonner';
import { createProject } from '@/actions';

const options = [
   { value: TAGS.BACKEND, label: 'Backend' },
   { value: TAGS.FRONTEND, label: 'Frontend' },
   { value: TAGS.FULLSTACK, label: 'Fullstack' },
   { value: TAGS.MOVIL, label: 'Movil' }
]

interface IFormValues {
   title: string;
   description: string;
   tags: Tags;
   image?: File;
}

const validationSchema = Yup.object({
   title: Yup.string().required("Title is required"),
   description: Yup.string().required("Description is required"),
   tags: Yup.array().of(Yup.string()).min(1, "Tags is required"),
   image: Yup.mixed().required("Image is required"),
});

const initialValues: IFormValues = {
   title: "",
   description: "",
   tags: [],
   image: undefined
}

interface ProjectFormProps {
   project?: IProject
}

export const ProjectForm = ({ }: ProjectFormProps) => {

   const [contentList, setContentList] = useState<IContentItem[]>([])
   const [file, setFile] = useState<File | undefined>(undefined)
   const imageRef = useRef<HTMLInputElement>(null)
   const router = useRouter()
   const selectTags = useId()
   const { loading } = useUI()
   const { getValue } = useStorage()

   const { values, setFieldValue, setFieldTouched, setFieldError, errors, touched, getFieldProps, handleSubmit } = useFormik({
      initialValues,
      onSubmit: async (values: IFormValues, { resetForm }) => {

         if (contentList.length === 0) {
            toast.error("You must add at least one content item")
            return
         }

         loading.run()

         const formData = new FormData();

         formData.append("title", values.title);
         formData.append("description", values.description);
         formData.append("tags", JSON.stringify(values.tags));

         if (values.image instanceof File) {
            formData.append("image", values.image);
         }

         const body = contentList.map((item, index) => {
            const content = { ...item };

            if (content.type === "image" && content.image?.file instanceof File) {
               formData.append(`body[${index}][image]`, content.image.file);

               content.image = {
                  subindex: content.image.subindex
               };
            }

            if (content.type === 'gallery' && content.gallery) {
               content.gallery = content.gallery.map((image, imageIndex) => {
                  if (image.file instanceof File) {
                     formData.append(
                        `body[${index}][gallery][${imageIndex}]`,
                        image.file
                     );

                     return {
                        subindex: image.subindex
                     };
                  }
                  return image;
               });
            }
            return content;
         });

         formData.append("body", JSON.stringify(body));

         const resp = await createProject(formData, getValue("token"))
         
         console.log( "resp: ", resp );

         if (!resp.ok) {
            const errors = new Object(resp.errors)
            if (Object.keys(errors).length === 0) {
               toast.error("Something get wrong, check logs !!!");
            } else {
               Object.keys(errors).forEach((err: string) => {
                  resp.errors && toast.error(resp.errors[err].msg);
               })
            }

            loading.stop()
            return;
         }

         resetForm()
         router.push("/admin/projects/")
         setFile(undefined)
         setContentList([])
         toast.success("Project created successfully !!!")
         setTimeout( () => loading.stop(), 2000 )
      },
      validationSchema,
   })

   const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
      const { files } = event.target

      if (!files || files.length === 0) {
         return
      }

      setFile(files[0]);
      setFieldValue("image", files[0]);
      setFieldTouched("image", true, false);
      setFieldError("image", undefined);
   }

   const addContent = () => {
      setContentList(prevState => [...prevState, {
         type: undefined,
         subindex: prevState.length,
      }])
   }

   const deleteContent = (id: number | string) => {

      const contentListAux = [...contentList]

      if (typeof id === 'string') {
         setContentList([...contentListAux.filter(c => c._id !== id)])
      } else {
         if (typeof id === 'number') {
            setContentList([...contentListAux.filter((c, index: number) => index !== id)])
         } else {
            throw new Error("The id is not valid");
         }
      }
   }

   const handleContentChange = (index: number, updatedContent: IContentItem) => {
      const contentListAux = [...contentList]
      contentListAux[index] = updatedContent
      setContentList(contentListAux)
   }

   return (
      <form onSubmit={handleSubmit} className='flex flex-col gap-3' >

         <div className='flex flex-row justify-between px-3'>
            <h2 className="min-w-0 font-semibold text-center text-lg md:text-xl lg:text-2xl text-blue-600 ">
               New Project
            </h2>

            <button type={'submit'}
               className="outline-none cursor-pointer	font-bold text-lg text-white bg-blue-600 focus:ring-4 focus:ring-blue-500 hover:bg-blue-800 rounded-lg py-1 px-4"
            >
               Save
            </button>
         </div>

         <div className='flex flex-row w-full px-3 gap-3'>

            <div className="flex flex-col w-1/2 ">
               <ImageFace
                  file={file}
                  onClick={() => imageRef.current?.click()}
                  full={true}
               />

               <input
                  ref={imageRef}
                  onChange={handleFile}
                  type="file"
                  accept="image/*"
                  className="hidden"
               />
               {errors.image && touched.image && (
                  <p className="mt-2 text-sm text-red-600"><span className="font-bold">Error: </span> {errors.image}! </p>
               )}
            </div>

            <div className="flex flex-col gap-3 w-1/2">

               <div className="">
                  <input type="text" {...getFieldProps("title")}
                     className={cn(
                        "rounded-lg block w-full p-2.5 focus:outline-none",
                        (!errors.title || !touched.title) && "text-gray-900 bg-gray-50 border border-gray-300 focus:ring-blue-500 focus:border-blue-500",
                        errors.title && touched.title && "bg-red-50 border border-red-500 text-red-900 placeholder-red-700 focus:ring-red-500 focus:border-red-500",
                     )}
                     placeholder="Title"
                     autoComplete="off"
                  />
                  {errors.title && touched.title && <p className="text-sm text-red-600 "><span className="font-bold">Error: </span> {errors.title}! </p>}
               </div>

               <div className="">
                  <Select
                     id='tags'
                     {...getFieldProps("tags")}
                     instanceId={selectTags}
                     isMulti
                     options={options}
                     classNamePrefix="select"
                     styles={{
                        control: (base, state) => ({
                           ...base,
                           backgroundColor: errors.tags && touched.tags ? '#fef2f2' : '#f9fafb',
                           borderColor: errors.tags && touched.tags
                              ? '#ef4444'
                              : state.isFocused
                                 ? '#3b82f6'
                                 : '#d1d5db',
                           borderRadius: '0.5rem',
                           minHeight: '42px',
                           boxShadow: state.isFocused
                              ? `0 0 0 1px ${errors.tags && touched.tags ? '#ef4444' : '#3b82f6'}`
                              : 'none',
                           '&:hover': {
                              borderColor: errors.tags && touched.tags ? '#ef4444' : '',
                           },
                        }),
                        placeholder: (base) => ({
                           ...base,
                           color: errors.tags && touched.tags ? '#ef4444' : '#9CA3AF',
                        }),
                        menu: (base) => ({
                           ...base,
                           zIndex: 50,
                        }),
                        option: (base, state) => ({
                           ...base,
                           backgroundColor: state.isSelected
                              ? '#2563eb'
                              : state.isFocused
                                 ? '#eff6ff'
                                 : 'white',
                           color: state.isSelected ? 'white' : '#111827',
                           cursor: 'pointer',
                        }),
                        multiValue: (base) => ({
                           ...base,
                           backgroundColor: '#dbeafe',
                           borderRadius: '0.375rem',
                        }),
                        multiValueLabel: (base) => ({
                           ...base,
                           color: '#1e40af',
                        }),
                        multiValueRemove: (base) => ({
                           ...base,
                           color: '#1e40af',
                           ':hover': {
                              backgroundColor: '#bfdbfe',
                              color: '#1e40af',
                           },
                        }),
                     }}
                     onChange={(selectedOptions) => {
                        setFieldValue('tags', selectedOptions.map(option => option.value));
                     }}
                     onBlur={() => setFieldTouched("tags", true)}
                     value={options.filter(option => values.tags.includes(option.value))}
                  />
                  {errors.tags && touched.tags && (
                     <p className="mt-2 text-sm text-red-600"> <span className="font-bold">Error: </span> {errors.tags}! </p>
                  )}
               </div>

               <div className="">
                  <textarea {...getFieldProps("description")}
                     placeholder="Description"
                     className={cn(
                        "w-full max-w-full min-w-0 min-h-72 rounded-lg block p-2.5 align-middle resize-y focus:outline-none",
                        (!errors.description || !touched.description) && "text-gray-900 bg-gray-50 border border-gray-300 focus:ring-blue-500 focus:border-blue-500",
                        errors.description && touched.description && "bg-red-50 border border-red-500 text-red-900 placeholder-red-700 focus:ring-red-500 focus:border-red-500",
                     )}
                  />
                  {errors.description && touched.description && (
                     <p className="mt-2 text-sm text-red-600"><span className="font-bold">Error: </span> {errors.description}! </p>
                  )}
               </div>

            </div>

         </div>

         <div className="w-full" >
            <ContentList contentList={contentList} deleteContent={deleteContent} handleContentChange={handleContentChange} />
         </div>

         <button
            type='button'
            onClick={addContent}
            className="fixed bottom-7 right-7 z-10 outline-none cursor-pointer hover:bg-green-800 bg-green-600 rounded-full focus:ring-4 focus:ring-green-200 hover:text-white text-white border-none"
         >
            <IoIosAdd className='text-5xl' />
         </button>
      </form>
   )
}