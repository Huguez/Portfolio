import { TAGS } from "@/lib";

export interface IImage {
   url?: string;
   file?: File;
   subindex?: number;
}

export type IImages = IImage[];

export type ProjectType = "text" | "image" | "code" | "list" | "subtitle" | "gallery" | undefined

export interface IContentItem {
   _id?: string;
   type: ProjectType;
   subindex: number;

   content?: string;

   image?: IImage;
      
   items?: string[];
   ordered?: boolean;

   gallery?: IImages;
}

export type Tag = typeof TAGS[keyof typeof TAGS];

export type Tags = Tag[];

export interface IProject {
   id: string;
   title: string;
   slung: string;
   description: string;
   tags: Tags;
   image: string;
   body: IContentItem[];
   createdAt: string;
   updatedAt: string;
}

export type IProjects = IProject[];