import { TAGS } from "@/lib";

export interface IImage {
   url: string;
   alt?: string;
   caption?: string;
}

export type IImages = IImage[]

export interface IContentItem {
   _id: string;
   type: "text" | "image" | "code" | "list" | "subtitle" | "gallery";
   content?: string;
   url?: string;
   alt?: string;
   caption?: string;
   language?: string;
   items?: string[];
   ordered?: boolean;
   images?: IImages;
}

export type Tag = typeof TAGS[keyof typeof TAGS];

export type Tags = Tag[];

export interface IProject {
   id: string;
   title: string;
   slung: string;
   body: IContentItem[];
   description: string;
   image: string;
   tags: Tags;
   createdAt: string;
   updatedAt: string;
}

export type IProjects = IProject[];