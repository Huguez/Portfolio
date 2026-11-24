'use server'

import { env } from "@/config";
import { IProject } from "@/interfaces";

const baseUrl = env.NEXT_PUBLIC_BASEURL

export interface getAllProjectsReturn {
   ok: boolean;
   projects?: IProject[];
   error?: any;
}

export const getProjects = async (pages: number, limit: number): Promise<getAllProjectsReturn> => {
   try {
      const params = new URLSearchParams({
         pages: pages.toString(),
         limit: limit.toString()
      }).toString();

      const endpoint = `${baseUrl}/project?${params}`

      const resp = await fetch(endpoint, {
         method: "GET",
         headers: {
            "Content-Type": "application/json"
         }
      });

      const data = await resp.json();

      return {
         ok: true,
         ...data
      }
   } catch (error) {
      console.error("Error fetching projects:", error);
      return { ok: false, error: error instanceof Error ? error.message : String(error) };
   }
}