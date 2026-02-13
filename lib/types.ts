export interface Bookmark {
    id: string
    user_id: string
    url: string
    title: string
    description?: string
    favicon_url?: string
    tags?: string[]
    is_favorite: boolean
    created_at: string
    updated_at: string
  }
  
  export interface User {
    id: string
    email?: string
    user_metadata?: {
      name?: string
      avatar_url?: string
    }
  }