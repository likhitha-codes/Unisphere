import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function handleFirestoreError(error: any, operation: string, path: string | null = null) {
  console.error(`Firestore ${operation} error:`, error);
  // Optional: Implementation of FirestoreErrorInfo throwing as per system instructions
}
