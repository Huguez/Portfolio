'use server'

import { env } from "@/config";
import { IProject } from "@/interfaces";

const baseUrl = env.NEXT_PUBLIC_BASEURL

export interface createProjectReturn {
   ok: boolean;
   project?: IProject;
   errors?: any;
}

export const createProject = async (projectData: FormData, token: string): Promise<createProjectReturn> => {
   try {
      const endpoint = `${baseUrl}/project/createProject`

      console.log(endpoint);

      const resp = await fetch(endpoint, {
         method: 'POST',
         headers: {
            "Authorization": `Bearer ${token}`,
         },
         body: projectData
      });

      const data = await resp.json();

      return {
         ok: true,
         ...data
      }
   } catch (error) {
      console.error("Error creating project:", error);
      return { ok: false, errors: error instanceof Error ? error.message : String(error) };
   }
}
