'use server'

import { env } from "@/config"

const baseUrl = env.NEXT_PUBLIC_BASEURL

interface putAboutMeReturn {
   ok: boolean;
   errors?: {
      [key: string]: { msg: string }
   }
}

export const updateResume = async (fd: FormData, token: string): Promise<putAboutMeReturn> => {
   try {
      const endpoint = `${baseUrl}/user/updateResume`
      
      const resp = await fetch( endpoint, {
         method: 'PUT',
         headers: {
            "Authorization": `Bearer ${ token }`
         },
         body: fd,
      } ).then( resp => resp.json() )

      return { ...resp  }
   }catch (error) {
      console.log(error);
      return { ok: false }
   }
}
