/**
 * Utility functions for the application.
 */

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function detectTextDirection(text:string):"ltr" | "rtl"{
  if(!text) return "ltr"
  const arabicRegex=/[\u0600-\u06FF]/
  if(arabicRegex.test(text)){
    return "rtl"
  }
  return "ltr"


}

export const BASE_API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3001"
