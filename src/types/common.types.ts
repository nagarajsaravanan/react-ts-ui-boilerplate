export type ThemeMode = 'light' | 'dark'
export type ThemePalette = 'indigo' | 'cobalt' | 'emerald' | 'obsidian'

export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data: T
}

export interface PaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface PaginatedResponse<T = unknown> {
  items: T[]
  meta: PaginationMeta
}

export interface User {
  id: string
  name: string
  email: string
  role?: string
  avatarUrl?: string
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'
