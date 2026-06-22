// npm install clsx tailwind-merge

import { clsx, ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...classNames: ClassValue[]): string {
    return twMerge(clsx(classNames))
}