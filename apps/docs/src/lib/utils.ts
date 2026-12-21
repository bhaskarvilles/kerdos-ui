import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * className helper for the docs app. Server components cannot call
 * functions from @kerdosui/react because its bundle is a client module.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
