import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { Rating } from '@/types/models'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function validateRating(value: number) : Rating {
    if (value < 0 || value > 5) {
        throw new Error('Rating must be between 0 and 5');
    }

    return value as Rating; 
}


