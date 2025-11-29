import { User, Book } from '@prisma/client'

export type UserType = User; 
export type BookType = Book; 
export type Rating = number & {__brand: 'Rating0to5'};



