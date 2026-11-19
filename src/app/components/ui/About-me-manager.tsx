'use client'

import React, { ChangeEvent, useEffect, useRef, useState } from 'react'
import { ModalTypeEnum, useStorage, useUI } from "@/context";
import { useFormik } from "formik"
import * as Yup from 'yup';
import { putAboutMe } from "@/actions";
import { toast } from "sonner";
import { certificateI, IAboutMeForm, Skill, Skills } from "@/interfaces";
import { BaseModal } from "./share/base-modal";
import { CertificationForm } from "./certification/Certification-form";
import { CertificationsList } from './certification/certifications-list';
import { AboutMeForm } from './About-me-form';
import { SkillsList } from './skill/Skills-list';

const initialValues: IAboutMeForm = {
   description: ""
}

const validationSchema = Yup.object({
   description: Yup.string().required("Description is required"),
});

interface AboutMeFormProps {
   image?: string;
   description?: string[];
   certifications?: certificateI[];
   skills?: Skills;
}

export function AboutMeManager(props: AboutMeFormProps) {

   const { image, description, certifications = [], skills = [] } = props
   const { loading, handleShowModal, modalType } = useUI()
   const { getValue } = useStorage()

   const imageRef = useRef<HTMLInputElement>(null)
   const [file, setFile] = useState<File | undefined>(undefined)
   const [auxCertifications, setAuxCertifications] = useState<certificateI[]>([]);
   const [auxCertification, setAuxCertification] = useState<certificateI | undefined>(undefined);
   const [auxSkills, setAuxSkills] = useState<Skills>(skills)

   const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
      const { files } = event.target

      if (!files || files.length) {
         return
      }

      setFile(files[0])
   }

   const { errors, touched, getFieldProps, handleSubmit, setFieldValue } = useFormik({
      initialValues,
      onSubmit: async (values: IAboutMeForm) => {
         loading.run()

         const fd = new FormData()

         if (file) {
            fd.append("photo", file)
         }

         fd.append("description", values.description)

         const user = getValue("user")

         fd.append("fullname", user.fullname)

         fd.append("certifications", JSON.stringify(auxCertifications))

         fd.append("skills", JSON.stringify(auxSkills.map(skill => {
            const { name, stars } = skill
            return { name, stars }
         })))

         const resp = await putAboutMe(fd, getValue("token"))

         if (!resp.ok) {
            console.log(resp);
            const errors = new Object(resp.errors)
            Object.keys(errors).forEach(err => {
               resp.errors && toast.error(resp.errors[err].msg);
            })
            loading.stop()
            return
         }

         toast.success(`Profile updated successfully!!`);
         loading.stop()
      },
      validationSchema,
   })

   const handleAddCertification = (values: certificateI, edit: boolean = false) => {

      const { image, title, link } = values

      const newCertificationList = [...auxCertifications]

      if (!edit) {
         newCertificationList.push({
            image,
            title,
            link
         })

         setAuxCertifications(newCertificationList)
         return;
      }

      const index = newCertificationList.findIndex(cer => cer.title === title)

      newCertificationList[index] = {
         image,
         title,
         link
      }

      setAuxCertifications(newCertificationList)
   }

   const handleDeleteCertification = (certification: certificateI) => {
      let newCertificationList = [...auxCertifications]

      newCertificationList = newCertificationList.filter((cer: certificateI) => cer.title !== certification.title)

      setAuxCertifications(newCertificationList)
   }

   const handleEditCertification = (certification: certificateI) => {
      if (certification.title.trim() === "") {
         return
      }
      setAuxCertification(certification)
      handleShowModal(ModalTypeEnum.CERTIFICATION)
   }

   const handleAddSkill = () => {
      const draftSkills = [ {
         name: "",
         stars: 0,
         edit: true
      }, ...auxSkills]
      
      setAuxSkills(draftSkills)
   }

   const handleEditSkill = (index: number) => {
      const newAuxSkills = [...auxSkills]
      newAuxSkills[index].edit = true
      setAuxSkills(newAuxSkills)
   }

   const handleDeleteSkill = (index: number) => {
      const newAuxSkills = [...auxSkills]

      setAuxSkills(newAuxSkills.filter((_, _index: number) => _index !== index))
   }

   const handleSaveSkill = (index: number, skill: Skill) => {

      const newAuxSkills = [...auxSkills]

      newAuxSkills[index].edit = false

      setAuxSkills(newAuxSkills)
   }

   const handleChangeSkills = (index: number, e: ChangeEvent<HTMLInputElement>) => {
      const newAuxSkills = [...auxSkills]
      const { value, name } = e.target

      if (name === 'name') {
         newAuxSkills[index].name = value
      } else {
         newAuxSkills[index].stars = Number(value)
      }

      setAuxSkills(newAuxSkills)
   }

   useEffect(() => {
      loading.run()
      setFieldValue('description', description)
      setFieldValue('image', image)
      setAuxCertifications(certifications)
      setAuxSkills(skills)
      setTimeout(() => loading.stop(), 1000)
   }, [])
   
   return (<>
      {
         modalType === ModalTypeEnum.CERTIFICATION && <BaseModal>
            <CertificationForm
               onAdd={handleAddCertification}
               certification={auxCertification}
            />
         </BaseModal>
      }

      <AboutMeForm
         handleSubmit={handleSubmit}
         getFieldProps={getFieldProps}
         image={image}
         file={file}
         imageRef={imageRef}
         handleFile={handleFile}
         errors={errors}
         touched={touched}
      />

      <hr className="bg-gray-200 h-0.5 w-8/12 max-w-screen-2xl mx-auto my-10" />

      <div className='w-full max-w-screen-2xl flex flex-col md:flex-row justify-between gap-5 mx-auto px-7 mb-5'>

         <CertificationsList
            certifications={auxCertifications}
            handleAddCertification={ ()=> { handleShowModal(ModalTypeEnum.CERTIFICATION) } }
            handleDeleteCertification={handleDeleteCertification}
            handleEditCertification={handleEditCertification}
         />

         <SkillsList
            skills={auxSkills}
            handleAddSkill={handleAddSkill}
            handleChangeSkills={handleChangeSkills}
            handleSaveSkill={handleSaveSkill}
            handleDeleteSkill={handleDeleteSkill}
            handleEditSkill={handleEditSkill}
         />
      </div>
   </>)
}