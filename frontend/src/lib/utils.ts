import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function arrShuffle(array: string[]) {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value)
}

export function htmlDecode(input: string) {
  const doc = new DOMParser().parseFromString(input, 'text/html')
  const res = doc.documentElement.textContent
  return res
}

export function queryBuilder(query: Record<string, unknown>): URLSearchParams {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) {
      searchParams.append(key, String(value))
    }
  }
  return searchParams
}
