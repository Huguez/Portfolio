'use server'

import { env } from "@/config";
import { IProject, Tags } from "@/interfaces";
import { DateRange } from 'react-day-picker'

const baseUrl = env.NEXT_PUBLIC_BASEURL

interface getProjectsProps {
   pages: number;
   limit: number;
   orderBy: string;
   tags: Tags;
   searchTerm: string
   date: DateRange;
}

export interface getAllProjectsReturn {
   ok: boolean;
   projects?: IProject[];
   count: number;
   error?: any;
}

export const getProjects = async ({pages, limit, orderBy, tags, searchTerm, date }: getProjectsProps ): Promise<getAllProjectsReturn> => {
   try {
      const controller = new AbortController();

      const params = new URLSearchParams({
         pages: pages.toString(),
         limit: limit.toString(),
         orderBy: orderBy,
         tags: tags.toString(),
         searchTerm,
         date: JSON.stringify(date)
      }).toString();

      const endpoint = `${baseUrl}/project?`+params

      const resp = await fetch(endpoint, {
         method: "GET",
         headers: {
            "Content-Type": "application/json"
         },
          signal: controller.signal,
         cache: 'no-store'
      });

      const data = await resp.json();

      return {
         ok: true,
         ...data
      }
   } catch (error) {
      console.error("Error fetching projects:", error);
      return { ok: false, count: 0, error: error instanceof Error ? error.message : String(error) };
   }
}