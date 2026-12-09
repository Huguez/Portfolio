'use client'

import { BaseModal, UploadCVForm } from "@/components";
import { ModalTypeEnum, useUI } from "@/context/UIcontext";

interface Props { children: React.ReactNode; }

export default function Layout({ children }: Props) {

   const { modalType } = useUI()

   return <div className="bg-slate-50 w-full mx-auto">
      {children}
      {modalType === ModalTypeEnum.CV && (
         <BaseModal>
            <UploadCVForm />
         </BaseModal>
      )}
   </div>
}