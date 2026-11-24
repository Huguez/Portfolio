import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const TAGS  = {
   FULLSTACK: 'FULLSTACK',
   FRONTEND: 'FRONTEND',
   BACKEND: 'BACKEND',
   MOVIL: 'MOVIL'
} as const;

