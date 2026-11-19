"use client"

import { createContext, useContext, useState } from "react";

export enum ModalTypeEnum {
   CV = 'cv',
   CERTIFICATION = 'certification',
   EXPERIENCE = 'experience',
   SKILL = 'skill'
};

type ValueOf<T> = T[keyof T]

export type ModalType = ValueOf<typeof ModalTypeEnum>;

interface initValuesI {
   modalType: ModalType | undefined;
   showModal: boolean;
   handleShowModal: (_:ModalType) => void;
   handleHideModal: () => void;
   showSidebar: boolean;
   handleSidebar: ( value: boolean ) => void;
   loading: {
      show: boolean;
      stop: () => void;
      run: () => void;
   }
}

const initValues = {
   showModal: false,
   modalType: undefined,
   handleShowModal: (_:ModalType) => {},
   handleHideModal: () => {},
   showSidebar: false,
   handleSidebar: ( value: boolean ) => {},
   loading: {
      show: false,
      stop: () => {},
      run: () => {},
   }
}

const UIContext = createContext<initValuesI>( initValues )

export const useUI = () => {
   return useContext( UIContext )
}

interface UIProps {
   children: React.ReactNode;
}

export function UIProvider( props: UIProps ) {

   const [ showModal, setShowModal ] = useState<boolean>(false)
   const [ showSidebar, setShowSidebar ] = useState<boolean>( false )
   const [ show, setShow ] = useState<boolean>( false )
   const [ modalType, setModalType ] = useState<ModalType | undefined>( undefined )

   const handleSidebar = ( value: boolean ) => {
      window.document.body.style.overflow = !value ? 'auto': 'hidden'
      setShowSidebar( value )
   }

   const stop = () => {
      window.document.body.style.overflow = 'auto'
      setShow( false )
   }

   const run = () => {
      window.document.body.style.overflow = 'hidden'
      setShow( true )
   }

   const handleShowModal = ( type: ModalType ) => {
      setShowModal(  true )
      setModalType( type )
   }

   const handleHideModal = () => {
      setShowModal(  false )
      setModalType( undefined )
   }

   const values = {
      showModal,
      modalType,
      handleShowModal,
      handleHideModal,
      showSidebar,
      handleSidebar,
      loading: {
         show,
         stop,
         run,
      }
   }

   return <UIContext.Provider value={ values }  { ...props } />
}