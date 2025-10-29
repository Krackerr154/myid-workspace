// Utility function for merging class names
// This is a simple implementation without external dependencies
// Once you run `npm install`, you can replace this with clsx + tailwind-merge

export type ClassValue = string | number | boolean | undefined | null | ClassValue[];

export function cn(...inputs: (string | undefined | false | null)[]): string {
  return inputs.filter(Boolean).join(' ');
}

// After npm install, you can use this version:
// import { clsx, type ClassValue } from 'clsx';
// import { twMerge } from 'tailwind-merge';
// export function cn(...inputs: ClassValue[]) {
//   return twMerge(clsx(inputs));
// }
